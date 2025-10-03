export async function fetchWithProxies(target, timeout=8000) {
  const proxies = [
    target,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(target)}`,
    `https://thingproxy.freeboard.io/fetch/${target}`,
    `https://corsproxy.io/?${encodeURIComponent(target)}`
  ];
  let lastErr = null;
  for (const u of proxies) {
    try {
      const controller = new AbortController();
      const id = setTimeout(()=>controller.abort(), timeout);
      const res = await fetch(u, { signal: controller.signal });
      clearTimeout(id);
      if (!res.ok) throw new Error('HTTP '+res.status);
      const text = await res.text();
      return { text, url: u };
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('All proxies failed');
}
