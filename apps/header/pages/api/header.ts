import type { NextApiRequest, NextApiResponse } from "next";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

// This file should be in pages/api/footer.ts to be used as an API route.
// If you want to serve a fragment at /footer, move this file to pages/api/footer.ts
// and access it via /api/footer, not /footer.
// If you want a page at /footer, use a React component export, not an API handler.

// For a page route (e.g., /footer):
// export default function FooterPage() {
//   return <footer><h1>Footer</h1></footer>;
// }

// For an API route (e.g., /api/footer):
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/html");
  const html = renderToStaticMarkup(
    React.createElement("footer", null, React.createElement("h1", null, "Footer"))
  );
  res.send(html);
}
