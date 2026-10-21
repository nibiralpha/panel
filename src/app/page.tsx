// src/app/page.tsx
import React, { Suspense } from "react";
import LoginFormComponent from "./Components/LoginComponent/LoginForm.Component";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div style={{ textAlign: "center", padding: "50px" }}>
          Loading sign in portal...
        </div>
      }
    >
      <LoginFormComponent />
    </Suspense>
  );
}
