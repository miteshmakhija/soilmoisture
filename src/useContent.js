import { useEffect, useState } from "react";
import bundled from "../content/site.json";

// The site renders immediately from the bundled copy of content/site.json,
// then refreshes from the Python API (/api/content) when it is available.
// Locally with `npm run dev` there is no Python API, so the bundled copy is used.
export default function useContent() {
  const [content, setContent] = useState(bundled);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/content")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (!cancelled && data && data.event) setContent(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return content;
}
