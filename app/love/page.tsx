import { Suspense } from "react";
import LoveContent from "./LoveContent";

export default function LovePage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, #2d0a5e 0%, #1a0530 40%, #0f0118 100%)",
          }}
        />
      }
    >
      <LoveContent />
    </Suspense>
  );
}
