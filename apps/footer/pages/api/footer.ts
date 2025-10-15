import type { NextApiRequest, NextApiResponse } from "next";
import { renderToStaticMarkup } from "react-dom/server";
import Footer from "../../components/Footer";
import React from "react";

function FooterFragment() {
  return React.createElement("footer", null, React.createElement(Footer));
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/html");
  const html = renderToStaticMarkup(React.createElement(FooterFragment));
  res.send(html);
}
