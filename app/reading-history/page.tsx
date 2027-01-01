import type { Metadata } from "next";
import { ReadingHistoryClient } from "./ReadingHistoryClient";

// Personal to each visitor, so it stays out of search engines
export const metadata: Metadata = {
  title: "سجل القراءة",
  robots: { index: false, follow: true },
};

export default function ReadingHistoryPage() {
  return <ReadingHistoryClient />;
}
