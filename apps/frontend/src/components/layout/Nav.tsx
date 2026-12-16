import { NavLink } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

export function Nav() {
  return (
    <nav>
      <div>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/goals">Savings</NavLink>
        <NavLink to="/expenses">Expenses</NavLink>
      </div>
      <div>
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <NavLink className="nav-button" to="/goals">
          Get Started
        </NavLink>
      </div>
    </nav>
  );
}
