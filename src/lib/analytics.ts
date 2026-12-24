// GA4 이벤트 전송. gtag가 아직 없으면(차단·로딩 전) 조용히 넘어간다.
export function trackEvent(name: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", name, params);
}
