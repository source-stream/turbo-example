import type { NextApiRequest, NextApiResponse } from "next";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

// For an API route (e.g., /api/footer):
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/html");
  const html = renderToStaticMarkup(
    React.createElement("header", null, React.createElement("h1", null, "Header"))
  );
  res.send(html);
}
