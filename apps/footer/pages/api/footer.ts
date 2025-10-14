import type { NextApiRequest, NextApiResponse } from "next";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

// Use React.createElement to avoid JSX parsing issues in API routes
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/html");
  const html = renderToStaticMarkup(
    React.createElement("footer", null, React.createElement("h1", null, "Footer"))
  );
  res.send(html);
}
