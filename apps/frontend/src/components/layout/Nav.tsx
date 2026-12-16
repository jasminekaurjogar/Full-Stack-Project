import { NavLink } from "react-router-dom";
import { Show, SignInButton, UserButton } from "@clerk/react";

export function Nav() {
  return (
    <nav>
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/goals">Savings</NavLink>
      <NavLink to="/expenses">Expenses</NavLink>

      <Show when="signed-out">
        <SignInButton mode="modal">
          <button type="button" className="nav-button">
            Sign in
          </button>
        </SignInButton>
      </Show>

      <Show when="signed-in">
        <UserButton />
      </Show>
    </nav>
  );
}
