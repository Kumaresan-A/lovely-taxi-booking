import { Suspense } from "react";

import LoginOperation from "@/components/Operations/LoginOperation";

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginOperation />
    </Suspense>
  );
}
