import type { Metadata } from "next";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false, follow: false } };

export default function Layout({ children }: LayoutProps<"/cart">) {
  return children;
}
