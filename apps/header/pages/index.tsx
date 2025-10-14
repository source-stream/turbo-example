import type { NextApiRequest, NextApiResponse } from "next";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const Fragment = () => (
  <header>
    <h1>Header</h1>
  </header>
);

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/html");
  res.send(renderToStaticMarkup(<Fragment />));
}
// ...existing code...
