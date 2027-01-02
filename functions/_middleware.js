// The miner site is paused while the legal review is under way.
// To re-enable it, delete this file (functions/_middleware.js) and push to main.
const PAUSED_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>ZBTC Miner - temporarily paused</title>
  <style>
    body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #0a1a24; color: #e8eef1; font-family: Arial, Helvetica, sans-serif; line-height: 1.55; }
    main { max-width: 560px; margin: 24px; padding: 28px; border: 1px solid rgba(80, 170, 190, 0.35); border-radius: 12px; background: rgba(13, 42, 51, 0.7); }
    h1 { margin-top: 0; font-size: 1.5rem; }
    a { color: #7fc4d2; }
    small { color: #9fb2ba; }
  </style>
</head>
<body>
  <main>
    <h1>ZBTC Miner is temporarily paused</h1>
    <p>This website is switched off while a legal review is under way. It will not be re-enabled until that review is complete.</p>
    <p>Nothing on this page asks you to connect a wallet or sign anything. Balances held in your own wallet are not affected by this pause. The ZBTC contract itself is a public smart contract on Base that runs independently of this website.</p>
    <p>Questions: <a href="mailto:hello@zynintel.com">hello@zynintel.com</a></p>
    <p><small>Information only, not financial advice. <a href="https://zynintel.com/privacy.html">Privacy</a> · <a href="https://zynintel.com/terms.html">Terms</a> · <a href="https://zynintel.com/risk-disclosure.html">Risk disclosure</a></small></p>
  </main>
</body>
</html>
`;

export async function onRequest() {
  return new Response(PAUSED_HTML, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Retry-After": "86400",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      "Strict-Transport-Security": "max-age=63072000; includeSubDomains",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    },
  });
}
