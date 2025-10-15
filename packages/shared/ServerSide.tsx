import React from "react";

interface ServerSidelProps {
  url: string;
}

export async function ServerSide({ url }: ServerSidelProps) {
  try {
    // This cache: "no-store" ensures we always fetch fresh data. We might want to adjust this based on use case.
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
