export interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  API: { fetch: (req: Request) => Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      return env.API.fetch(request);
    }
    if (url.pathname === '/favicon.ico') {
      const svgUrl = new URL('/favicon.svg', url.origin);
      return env.ASSETS.fetch(new Request(svgUrl.toString(), request));
    }
    return env.ASSETS.fetch(request);
  },
};
