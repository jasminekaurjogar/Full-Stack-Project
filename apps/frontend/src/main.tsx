import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/react";
import App from "./App";
import "./index.css";

const root = createRoot(document.getElementById("root")!);
const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// ClerkProvider needs the publishable key from apps/frontend/.env
if (!clerkKey) {
  root.render(
    <p>
      Add VITE_CLERK_PUBLISHABLE_KEY to apps/frontend/.env and restart the app.
    </p>,
  );
} else {
  root.render(
    <ClerkProvider publishableKey={clerkKey} afterSignOutUrl="/">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ClerkProvider>,
  );
}
