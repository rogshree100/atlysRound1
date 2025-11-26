"use client";
import React from "react";
import { useAuth } from "../../context/AuthContext";
import Button from "./Button";

export function SignOutButton() {
  const { signOut } = useAuth();
  return (
    <Button variant="secondary" onClick={signOut} className="text-xs py-1 px-3">
      Sign Out
    </Button>
  );
}

export default SignOutButton;
