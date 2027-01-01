/** Arabic reading-time label for an HTML article, at 200 words a minute. */
export function getReadingTime(html: string): string {
  const words = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  if (minutes === 1) return "قراءة في دقيقة";
  if (minutes === 2) return "قراءة في دقيقتين";
  return `قراءة في ${minutes} ${minutes <= 10 ? "دقائق" : "دقيقة"}`;
}
