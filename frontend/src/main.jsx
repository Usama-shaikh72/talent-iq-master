import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ClerkProvider } from "@clerk/clerk-react";
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

const queryClient = new QueryClient();

const root = createRoot(document.getElementById("root"));

if (!PUBLISHABLE_KEY) {
  console.error("Missing Clerk Publishable Key");
  root.render(
    <h1 style={{ textAlign: "center", marginTop: "50px" }}>
      Missing Clerk Publishable Key 🚨 <br />
      Please check your .env file
    </h1>
  );
} else {
  root.render(
    <StrictMode>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
            <App />
          </ClerkProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </StrictMode>
  );
}
