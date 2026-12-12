/**
 * Two separate passwords, checked on Vercel's server before any file is sent:
 *   /nerpa and everything under it -> NERPA password
 *   everything else                -> UNERA password
 * To change a password without editing code, set UNERA_PASSWORD / NERPA_PASSWORD in
 * Vercel (Project -> Settings -> Environment Variables) and redeploy.
 */
import { next } from "@vercel/functions";

const SITES = {
  unera: { name: "UNERA", password: () => process.env.UNERA_PASSWORD || "Unera888+++" },
  nerpa: { name: "NERPA · Invented by UNERA", password: () => process.env.NERPA_PASSWORD || "Nerpa396!" },
};

// The logo also appears on NERPA pages, so NERPA visitors need it without the UNERA password.
const PUBLIC = new Set(["/assets/logo-unera.png", "/favicon.png"]);

async function token(site: string, password: string) {
  const data = new TextEncoder().encode(`${site}:${password}:v1`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function loginPage(key: "unera" | "nerpa", wrong: boolean) {
  const back = key === "nerpa" ? '<a href="/">← Back to UNERA</a>' : "";
  const dark = key === "nerpa" ? "body{background:#0b0c10}form{background:#111319;border-color:#2a2e38;border-top:3px solid #f8c757;color:#fff}input{background:#0b0c10;color:#fff}button{background:#f8c757;color:#0b0c10}a{color:#fff}" : "";
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${SITES[key].name} | Private</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f7fa;color:#0B1F33;font:15px/1.5 Inter,system-ui,sans-serif}
form{box-sizing:border-box;width:min(400px,calc(100% - 32px));background:#fff;border:1px solid #dfe4ec;border-radius:10px;padding:36px}
small{letter-spacing:.2em;text-transform:uppercase}h1{font:700 24px Georgia,serif;margin:10px 0 24px}
input,button{box-sizing:border-box;width:100%;height:44px;border-radius:6px;font:inherit}
input{border:1px solid #c5cddb;padding:0 12px;margin:6px 0 16px}button{border:0;background:#0B1F33;color:#fff;cursor:pointer}
p{color:#b42318;margin:0 0 12px}a{display:block;text-align:center;margin-top:18px;color:#0B1F33}
${dark}</style></head><body><form method="post">
<small>${SITES[key].name}</small><h1>This site is private</h1>
<label for="p">Password</label><input id="p" name="password" type="password" autocomplete="current-password" required autofocus>
${wrong ? '<p role="alert">Incorrect password.</p>' : ""}<button type="submit">Enter</button>${back}
</form></body></html>`;
  return new Response(html, {
    status: 401,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

export default async function middleware(request: Request) {
  const url = new URL(request.url);
  // Encoded slashes could disguise which site a path belongs to.
  if (/%2f|%5c/i.test(url.pathname)) return new Response("Bad request", { status: 400 });
  if (PUBLIC.has(url.pathname)) return next();

  const key = url.pathname === "/nerpa" || url.pathname.startsWith("/nerpa/") ? "nerpa" : "unera";
  const cookie = `${key}_access`;
  const expected = await token(key, SITES[key].password());
  const cookies = (request.headers.get("cookie") ?? "").split(/;\s*/);
  if (cookies.includes(`${cookie}=${expected}`)) return next();

  if (request.method === "POST") {
    const form = await request.formData().catch(() => null);
    if (form?.get("password") === SITES[key].password()) {
      return new Response(null, {
        status: 303,
        headers: {
          location: url.pathname + url.search,
          "set-cookie": `${cookie}=${expected}; Path=/; HttpOnly; Secure; SameSite=Lax`,
          "cache-control": "no-store",
        },
      });
    }
    return loginPage(key, true);
  }
  return loginPage(key, false);
}
