"use client";

import { Button } from "@/components/shared/Button";

export function QuickExitButton() {
  function handleQuickExit() {
    window.location.replace("https://www.google.com");
  }

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={handleQuickExit}
      className="text-[#b3261e]!"
    >
      Keluar cepat
    </Button>
  );
}
