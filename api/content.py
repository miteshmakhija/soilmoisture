"""GET /api/content -> the site's content as JSON (from content/site.json).

Vercel runs each file in /api as a Python serverless function.
"""
import json
from http.server import BaseHTTPRequestHandler
from pathlib import Path

CONTENT_FILE = Path(__file__).resolve().parent.parent / "content" / "site.json"


def load_content():
    with CONTENT_FILE.open(encoding="utf-8") as f:
        data = json.load(f)
    data.pop("_README", None)
    return data


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            body = json.dumps(load_content(), ensure_ascii=False).encode("utf-8")
            status = 200
        except Exception as exc:  # report errors as JSON rather than a crash page
            body = json.dumps({"error": str(exc)}).encode("utf-8")
            status = 500
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600")
        self.end_headers()
        self.wfile.write(body)
