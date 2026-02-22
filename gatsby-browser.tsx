import React from "react";
import { CartProvider } from "./src/context/cart-context";
import TopBar from "./src/components/TopBar";
import StoreHeader from "./src/components/StoreHeader";
import StoreNavigation from "./src/components/StoreNavigation";
import StoreFooter from "./src/components/StoreFooter";
import "./src/styles/globals.css";

export const wrapRootElement = ({ element }: { element: React.ReactElement }) => (
  <CartProvider>{element}</CartProvider>
);

export const wrapPageElement = ({ element }: { element: React.ReactElement }) => (
  <>
    <TopBar />
    <StoreHeader />
    <StoreNavigation />
    {element}
    <StoreFooter />
  </>
);
