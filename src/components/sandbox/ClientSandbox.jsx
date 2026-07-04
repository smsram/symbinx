"use client";

import dynamic from "next/dynamic";

const SandboxSection = dynamic(() => import("./SandboxSection"), {
  ssr: false,
});

export default function ClientSandbox() {
  return <SandboxSection />;
}
