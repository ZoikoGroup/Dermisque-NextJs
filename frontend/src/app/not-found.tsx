import type { Metadata } from "next";
import { LostPage } from "@/components/not-found/lost-page";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <LostPage />;
}
