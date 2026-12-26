import type { Metadata } from "next";
import OpenSource from "@/components/OpenSource";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "The Revize accessibility platform, the Ignix UI MCP server, ConnectEdApp, and recent open-source products for AI agents and Postgres.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Projects />
      <OpenSource />
    </>
  );
}
