import { Suspense } from "react";
import SignInForm from "./SignInForm";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <p className="text-gray-600">Cargando...</p>
        </div>
      }
    >
      <SignInForm />
    </Suspense>
  );
}
