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
    const { session_id } = req.body as { session_id: string };

    if (!session_id) {
      return res.status(400).json({ error: "session_id is required" });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ error: "Server configuration error" });
    }

    const stripe = getStripe();

    const session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["payment_intent"],
    });

    const paymentIntent = session.payment_intent as Stripe.PaymentIntent | null;

    return res.status(200).json({
      status: session.status,
      payment_status: session.payment_status,
      payment_intent_id: paymentIntent?.id || null,
      payment_intent_status: paymentIntent?.status || null,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to retrieve session status";
    return res.status(500).json({ error: errorMessage });
  }
}
