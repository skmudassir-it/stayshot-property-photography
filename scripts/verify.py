#!/usr/bin/env python3
"""Poll the deployed site and verify key endpoints."""
import json
import time
import urllib.error
import urllib.request

BASE = "https://stayshot-property-photography.amsitservices.com"


def fetch(path, method="GET", data=None, timeout=30):
    body = json.dumps(data).encode() if data is not None else None
    req = urllib.request.Request(
        BASE + path,
        data=body,
        method=method,
        headers={"Content-Type": "application/json"} if body else {},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read(2000)
    except urllib.error.HTTPError as e:
        return e.code, b""
    except Exception as e:
        return -1, str(e).encode()


def main():
    deadline = time.time() + 600
    status = -1
    while time.time() < deadline:
        status, _ = fetch("/")
        print("poll", status, flush=True)
        if status == 200:
            break
        time.sleep(20)

    print("FINAL_HOME_STATUS", status, flush=True)

    checks = [
        "/robots.txt",
        "/sitemap.xml",
        "/services",
        "/services/airbnb-listing-photography",
        "/images/hero.jpg",
        "/images/service-drone.jpg",
        "/images/og.jpg",
    ]
    for path in checks:
        c, _ = fetch(path)
        print(path, c, flush=True)

    c, body = fetch(
        "/api/quote",
        "POST",
        {
            "name": "Test Guest",
            "email": "guest@example.com",
            "propertyType": "Cabin",
            "service": "Drone Aerial Photography",
            "message": "Interested in a quote for our lakefront cabin this month.",
        },
    )
    print("/api/quote-valid", c, body[:200], flush=True)

    c, body = fetch("/api/quote", "POST", {"name": "X"})
    print("/api/quote-invalid", c, body[:200], flush=True)


if __name__ == "__main__":
    main()
