import type { GatsbyFunctionRequest, GatsbyFunctionResponse } from "gatsby";
import Stripe from "stripe";

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY || "", {
    apiVersion: "2025-02-24.acacia",
    typescript: true,
  });
}

export default async function handler(
  req: GatsbyFunctionRequest,
  res: GatsbyFunctionResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { items, total, subtotal, tax, uiMode } = req.body as {
      items: Array<{
        name: string;
        subtitle: string;
        color: string;
        size: string;
        price: number;
        quantity: number;
        image: string;
      }>;
      total: number;
      subtotal: number;
      tax: number;
      uiMode: string;
    };

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "No items provided" });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ error: "Server configuration error" });
    }

    const stripe = getStripe();

    const lineItems = items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          description: `${item.subtitle} - ${item.color} - Size: ${item.size}`,
          images: [item.image],
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const origin = req.headers.origin || "http://localhost:8000";

    if (uiMode === "hosted") {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/checkout?canceled=true`,
        metadata: {
          subtotal: subtotal.toFixed(2),
          tax: tax.toFixed(2),
          total: total.toFixed(2),
        },
      });

      return res.status(200).json({
        sessionId: session.id,
        url: session.url,
      });
    }

    const session = await stripe.checkout.sessions.create({
      ui_mode: "custom" as any,
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      return_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      metadata: {
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        total: total.toFixed(2),
      },
    });

    return res.status(200).json({
      clientSecret: session.client_secret,
      sessionId: session.id,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to create checkout session";
    return res.status(500).json({ error: errorMessage });
  }
}
