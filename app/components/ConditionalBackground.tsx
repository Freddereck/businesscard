"use client";
import { usePathname } from "next/navigation";
import DynamicBackground from "./DynamicBackground";
import BackgroundToggle from "./BackgroundToggle";

export default function ConditionalBackground() {
  const pathname = usePathname();
  if (pathname === "/terms") return null;
  return (
    <>
      <DynamicBackground />
      <BackgroundToggle />
    </>
  );
} 