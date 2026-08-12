#!/usr/bin/env python3
"""Generate all StayShot site images via FAL.ai flux/dev queue API."""
import json
import os
import time
import urllib.request

KEY = open("/tmp/fal_key.txt").read().strip()
HDRS = {"Authorization": f"Key {KEY}", "Content-Type": "application/json"}
SUBMIT_URL = "https://queue.fal.run/fal-ai/flux/dev"
OUT_DIR = "public/images"
os.makedirs(OUT_DIR, exist_ok=True)

STYLE = (
    "bright inviting vacation rental interior photography, crisp white linen, "
    "warm natural window light, terracotta and coral accent decor, "
    "hotel-quality styling, professional real estate photo, no people, no text, no words, no watermark"
)

IMAGES = [
    ("hero.jpg", f"Airy vacation rental living room, white linen sofa, coral accent pillows, oak floors, indoor plants. {STYLE}", "landscape_16_9"),
    ("service-airbnb.jpg", f"Styled king bedroom in a vacation rental, crisp white bedding, coral throw, sheer curtains with warm morning light, neutral walls. {STYLE}", "landscape_16_9"),
    ("service-twilight.jpg", f"Modern vacation home exterior at twilight, warm interior lights glowing through windows, pool reflection, deep blue dusk sky, palm trees. {STYLE}", "landscape_16_9"),
    ("service-staging.jpg", f"Elegant staged living room, neutral furniture, coral accent armchair, styled coffee table with terracotta vases, sunlit. {STYLE}", "landscape_16_9"),
    ("service-3dtour.jpg", f"Spacious open-plan living and dining area, white linen sofa, wooden dining table, wide angle, warm light, seamless floor plan. {STYLE}", "landscape_16_9"),
    ("service-drone.jpg", f"Aerial drone view of a coastal vacation rental house with terrace near turquoise sea, golden hour, top-down. {STYLE}", "landscape_16_9"),
    ("service-styling.jpg", f"Styled dining table in a vacation rental, terracotta ceramic vases, linen napkins, coral decor accents, warm natural light. {STYLE}", "landscape_16_9"),
    ("service-video.jpg", f"Cozy modern living room with cinematic warm lighting, fireplace, plush sofa, inviting film-still mood. {STYLE}", "landscape_16_9"),
    ("about.jpg", f"Professional camera on a tripod in a bright styled vacation rental bedroom, warm light, behind-the-scenes setup. {STYLE}", "landscape_16_9"),
    ("project-cabin.jpg", f"Rustic modern mountain cabin interior, wood beams, white linen sofa, large windows with forest view, warm inviting light. {STYLE}", "landscape_16_9"),
    ("project-coastal.jpg", f"Bright coastal apartment living room, white walls, blue and coral accents, sea view window, airy. {STYLE}", "landscape_16_9"),
    ("project-villa.jpg", f"Luxury villa bedroom with canopy bed, crisp white linen, terracotta accents, arched window light, high-end. {STYLE}", "landscape_16_9"),
    ("cta.jpg", f"Warm inviting vacation rental bedroom at golden hour, soft coral bedding accents, glowing bedside lamp, cozy welcoming mood. {STYLE}", "landscape_16_9"),
    ("og.jpg", f"Stunning bright vacation rental interior, white linen sofa and coral accents, sunlight streaming, editorial real estate photo. {STYLE}", "landscape_16_9"),
    ("gallery-kitchen.jpg", f"Modern vacation rental kitchen, white cabinetry, terracotta tile backsplash, styled countertop with ceramics, bright natural light. {STYLE}", "landscape_16_9"),
    ("gallery-bath.jpg", f"Spa-like vacation rental bathroom, freestanding tub, warm wood accents, coral towel accents, soft natural light. {STYLE}", "landscape_16_9"),
]


def call(url, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(
        url, data=data, headers=HDRS, method="POST" if data else "GET"
    )
    with urllib.request.urlopen(req, timeout=90) as r:
        raw = r.read()
        try:
            return json.loads(raw.decode())
        except Exception:
            return {}


def main():
    subs = []
    for name, prompt, size in IMAGES:
        try:
            resp = call(SUBMIT_URL, {"prompt": prompt, "image_size": size})
            su = resp.get("status_url")
            if not su:
                print("NO-STATUS", name, str(resp)[:200], flush=True)
                continue
            subs.append({"name": name, "status_url": su, "t0": time.time()})
            print("SUBMITTED", name, flush=True)
        except Exception as e:
            print("SUBMIT-ERR", name, repr(e), flush=True)

    pending = list(subs)
    while pending:
        time.sleep(3)
        still = []
        for s in pending:
            if time.time() - s["t0"] > 300:
                print("TIMEOUT", s["name"], flush=True)
                continue
            try:
                st = call(s["status_url"])
            except Exception as e:
                print("POLL-ERR", s["name"], repr(e), flush=True)
                still.append(s)
                continue
            status = st.get("status")
            if status == "COMPLETED":
                imgs = st.get("images") or [{}]
                url = imgs[0].get("url") if imgs else None
                if not url and st.get("response_url"):
                    try:
                        rr = call(st["response_url"])
                        imgs = rr.get("images") or [{}]
                        url = imgs[0].get("url") if imgs else None
                    except Exception as e:
                        print("RESP-ERR", s["name"], repr(e), flush=True)
                if url:
                    try:
                        req = urllib.request.Request(url, headers=HDRS)
                        with urllib.request.urlopen(req, timeout=120) as r:
                            data = r.read()
                        if len(data) < 5000:
                            raise ValueError("tiny file")
                        with open(os.path.join(OUT_DIR, s["name"]), "wb") as f:
                            f.write(data)
                        print("DONE", s["name"], len(data), flush=True)
                    except Exception as e:
                        print("DL-ERR", s["name"], repr(e), flush=True)
                        still.append(s)
                else:
                    still.append(s)
            elif status in ("FAILED", "ERROR", "CANCELLED"):
                print("FAILED", s["name"], str(st)[:200], flush=True)
            else:
                still.append(s)
        pending = still

    print("ALL-DONE", flush=True)


if __name__ == "__main__":
    main()
