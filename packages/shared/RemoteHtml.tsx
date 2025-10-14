import React from "react";

interface RemoteHtmlProps {
  url: string;
}

export async function RemoteHtml({ url }: RemoteHtmlProps) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      return <div style={{ color: "red" }}>Error: Failed to fetch: {res.status}</div>;
    }
    const html = await res.text();
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  } catch (err: any) {
    return <div style={{ color: "red" }}>Error: {err.message || String(err)}</div>;
  }
}
