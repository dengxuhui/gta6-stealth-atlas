#!/usr/bin/env python3
"""Automated Bilibili & YouTube stealth guide discovery and video inspection pipeline.

Adapted from the collector patterns in `gta6-sentiment-research`.
Run with:
    uv run --with httpx python scripts/video_pipeline.py search ...
    uv run --with httpx python scripts/video_pipeline.py inspect ...
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path
from typing import Any

import httpx

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / "cache"

BILI_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Referer": "https://www.bilibili.com/",
}

YOUTUBE_API = "https://www.googleapis.com/youtube/v3"

MIXIN_KEY_ENC_TAB = [
    46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35,
    27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13,
    37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4,
    22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52,
]


def load_env() -> None:
    """Load .env from current repo, falling back to sibling gta6-sentiment-research/.env."""
    candidates = [
        ROOT / ".env",
        ROOT.parent / "gta6-sentiment-research" / ".env",
    ]
    for env_path in candidates:
        if not env_path.exists():
            continue
        for raw_line in env_path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key and val and not os.getenv(key):
                os.environ[key] = val


def _strip_html(text: str) -> str:
    return re.sub(r"<[^>]+>", "", text or "").strip()


def _parse_bili_duration(raw: str) -> int:
    if not raw:
        return 0
    parts = [int(p) for p in raw.split(":") if p.isdigit()]
    if len(parts) == 2:
        return parts[0] * 60 + parts[1]
    if len(parts) == 3:
        return parts[0] * 3600 + parts[1] * 60 + parts[2]
    return 0


def _iso_duration_to_seconds(value: str | None) -> int:
    if not value:
        return 0
    match = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", value)
    if not match:
        return 0
    days, hours, minutes, seconds = (int(x or 0) for x in match.groups())
    return days * 86400 + hours * 3600 + minutes * 60 + seconds


def _bili_client() -> httpx.Client:
    client = httpx.Client(headers=dict(BILI_HEADERS), timeout=20.0, follow_redirects=True)
    cookie = os.getenv("BILIBILI_COOKIE", "").strip()
    if cookie:
        normalized = re.sub(r"\s+(?=[A-Za-z0-9_]+=)", "; ", cookie)
        for part in normalized.split(";"):
            part = part.strip()
            if "=" in part:
                key, value = part.split("=", 1)
                client.cookies.set(key.strip(), value.strip(), domain=".bilibili.com")
        if "buvid3" not in client.cookies:
            spi = client.get("https://api.bilibili.com/x/frontend/finger/spi").json()
            if spi.get("code") == 0:
                client.cookies.set("buvid3", spi["data"]["b_3"], domain=".bilibili.com")
                client.cookies.set("buvid4", spi["data"]["b_4"], domain=".bilibili.com")
        return client
    client.get("https://www.bilibili.com/")
    return client


def _get_wbi_keys(client: httpx.Client) -> tuple[str, str]:
    resp = client.get("https://api.bilibili.com/x/web-interface/nav")
    resp.raise_for_status()
    data = resp.json()["data"]
    img_url = data["wbi_img"]["img_url"]
    sub_url = data["wbi_img"]["sub_url"]
    return (
        img_url.rsplit("/", 1)[1].split(".")[0],
        sub_url.rsplit("/", 1)[1].split(".")[0],
    )


def _sign_wbi(params: dict[str, Any], img_key: str, sub_key: str) -> dict[str, Any]:
    mixin_key = "".join((img_key + sub_key)[i] for i in MIXIN_KEY_ENC_TAB)[:32]
    signed = dict(params)
    signed["wts"] = round(time.time())
    signed = dict(sorted(signed.items()))
    filtered = {
        k: "".join(ch for ch in str(v) if ch not in "!'()*")
        for k, v in signed.items()
    }
    query = urllib.parse.urlencode(filtered, quote_via=urllib.parse.quote)
    signed["w_rid"] = hashlib.md5((query + mixin_key).encode("utf-8")).hexdigest()
    return signed


def search_bilibili(queries: list[str], limit: int = 12) -> list[dict[str, Any]]:
    client = _bili_client()
    found: dict[str, dict[str, Any]] = {}
    for q in queries:
        for order in ("totalrank", "click"):
            try:
                resp = client.get(
                    "https://api.bilibili.com/x/web-interface/search/type",
                    params={
                        "search_type": "video",
                        "keyword": q,
                        "order": order,
                        "page": 1,
                        "page_size": min(20, limit),
                    },
                )
                payload = resp.json()
                if payload.get("code") != 0:
                    print(f"[bilibili] WARN query={q!r} order={order}: {payload.get('message')}", file=sys.stderr)
                    continue
                items = (payload.get("data") or {}).get("result") or []
                for item in items[:limit]:
                    bvid = item.get("bvid")
                    if not bvid:
                        continue
                    if bvid not in found:
                        found[bvid] = {
                            "platform": "bilibili",
                            "video_id": bvid,
                            "aid": item.get("aid"),
                            "title": _strip_html(str(item.get("title", ""))),
                            "author": item.get("author", ""),
                            "play": int(item.get("play", 0) or 0),
                            "favorites": int(item.get("favorites", 0) or 0),
                            "duration_sec": _parse_bili_duration(str(item.get("duration", ""))),
                            "description": _strip_html(str(item.get("description", ""))),
                            "url": f"https://www.bilibili.com/video/{bvid}",
                            "matched_queries": [],
                        }
                    tag = f"{q}:{order}"
                    if tag not in found[bvid]["matched_queries"]:
                        found[bvid]["matched_queries"].append(tag)
            except Exception as exc:
                print(f"[bilibili] ERROR query={q!r}: {exc}", file=sys.stderr)
            time.sleep(0.8)
    return sorted(found.values(), key=lambda x: (x["play"], x["favorites"]), reverse=True)


def search_youtube(queries: list[str], limit: int = 10) -> list[dict[str, Any]]:
    api_key = os.getenv("YOUTUBE_API_KEY", "").strip()
    client = httpx.Client(timeout=25.0)
    found: dict[str, dict[str, Any]] = {}

    for q in queries:
        results: list[dict[str, Any]] = []
        if api_key:
            try:
                resp = client.get(
                    f"{YOUTUBE_API}/search",
                    params={
                        "part": "snippet",
                        "q": q,
                        "type": "video",
                        "order": "relevance",
                        "maxResults": min(25, limit),
                        "key": api_key,
                    },
                )
                resp.raise_for_status()
                ids = [
                    it["id"]["videoId"]
                    for it in resp.json().get("items", [])
                    if it.get("id", {}).get("videoId")
                ]
                if ids:
                    vresp = client.get(
                        f"{YOUTUBE_API}/videos",
                        params={
                            "part": "snippet,statistics,contentDetails",
                            "id": ",".join(ids),
                            "key": api_key,
                        },
                    )
                    vresp.raise_for_status()
                    for item in vresp.json().get("items", []):
                        sn = item.get("snippet", {})
                        st = item.get("statistics", {})
                        cd = item.get("contentDetails", {})
                        results.append(
                            {
                                "video_id": item["id"],
                                "title": sn.get("title", ""),
                                "author": sn.get("channelTitle", ""),
                                "play": int(st.get("viewCount", 0) or 0),
                                "likes": int(st.get("likeCount", 0) or 0),
                                "duration_sec": _iso_duration_to_seconds(cd.get("duration")),
                                "description": sn.get("description", ""),
                            }
                        )
            except Exception as exc:
                print(f"[youtube] API ERROR query={q!r}: {exc} -> falling back to yt-dlp ytsearch", file=sys.stderr)
        if not results:
            ytdlp_search_cmd = (
                ["uvx", "yt-dlp", f"ytsearch{limit}:{q}", "--dump-json", "--flat-playlist", "--no-warnings"]
                if shutil.which("uvx")
                else (["yt-dlp", f"ytsearch{limit}:{q}", "--dump-json", "--flat-playlist", "--no-warnings"] if shutil.which("yt-dlp") else [])
            )
            if ytdlp_search_cmd:
                proc = subprocess.run(
                    ytdlp_search_cmd,
                    capture_output=True,
                    text=True,
                    check=False,
                )
                for line in proc.stdout.splitlines():
                    if not line.strip():
                        continue
                    try:
                        item = json.loads(line)
                        results.append(
                            {
                                "video_id": item.get("id"),
                                "title": item.get("title", ""),
                                "author": item.get("channel") or item.get("uploader") or "",
                                "play": int(item.get("view_count") or 0),
                                "likes": 0,
                                "duration_sec": int(item.get("duration") or 0),
                                "description": item.get("description") or "",
                            }
                        )
                    except json.JSONDecodeError:
                        continue

        for item in results:
            vid = item.get("video_id")
            if not vid:
                continue
            if vid not in found:
                found[vid] = {
                    "platform": "youtube",
                    "video_id": vid,
                    "title": item["title"],
                    "author": item["author"],
                    "play": item["play"],
                    "likes": item.get("likes", 0),
                    "duration_sec": item["duration_sec"],
                    "description": item.get("description", ""),
                    "url": f"https://www.youtube.com/watch?v={vid}",
                    "matched_queries": [],
                }
            if q not in found[vid]["matched_queries"]:
                found[vid]["matched_queries"].append(q)
        time.sleep(0.4)

    return sorted(found.values(), key=lambda x: x["play"], reverse=True)


def fetch_bili_video_detail(bvid: str) -> dict[str, Any]:
    client = _bili_client()
    resp = client.get("https://api.bilibili.com/x/web-interface/view", params={"bvid": bvid})
    data = resp.json().get("data") or {}
    aid = data.get("aid")
    cid = data.get("cid")
    subtitles: list[str] = []
    if aid and cid:
        try:
            img_key, sub_key = _get_wbi_keys(client)
            signed = _sign_wbi({"aid": aid, "cid": cid}, img_key, sub_key)
            p_resp = client.get("https://api.bilibili.com/x/player/wbi/v2", params=signed).json()
            sub_list = ((p_resp.get("data") or {}).get("subtitle") or {}).get("subtitles") or []
            for sub in sub_list[:2]:
                sub_url = sub.get("subtitle_url", "")
                if sub_url.startswith("//"):
                    sub_url = "https:" + sub_url
                if sub_url:
                    s_data = client.get(sub_url).json()
                    for seg in s_data.get("body", []):
                        subtitles.append(f"[{int(seg.get('from', 0)):03d}s] {seg.get('content', '')}")
        except Exception as exc:
            print(f"[bilibili] subtitle fetch note: {exc}", file=sys.stderr)

    return {
        "platform": "bilibili",
        "video_id": bvid,
        "aid": aid,
        "cid": cid,
        "title": data.get("title", ""),
        "author": (data.get("owner") or {}).get("name", ""),
        "duration_sec": data.get("duration", 0),
        "description": data.get("desc", ""),
        "url": f"https://www.bilibili.com/video/{bvid}",
        "subtitles": subtitles,
    }


def extract_frames(video_path: Path, out_dir: Path, interval: int = 8, start_sec: int = 0, end_sec: int | None = None) -> dict[str, Any]:
    """Extract timestamped full frames + bottom-left minimap crops + overview storyboard."""
    frames_dir = out_dir / "frames"
    minimap_dir = out_dir / "minimaps"
    frames_dir.mkdir(parents=True, exist_ok=True)
    minimap_dir.mkdir(parents=True, exist_ok=True)

    # Probe duration and resolution
    probe = subprocess.run(
        [
            "ffprobe",
            "-v", "error",
            "-select_streams", "v:0",
            "-show_entries", "stream=width,height:format=duration",
            "-of", "json",
            str(video_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    info = json.loads(probe.stdout)
    duration = float((info.get("format") or {}).get("duration") or 0)
    stream = (info.get("streams") or [{}])[0]
    width = int(stream.get("width") or 1280)
    height = int(stream.get("height") or 720)

    end = min(duration, float(end_sec)) if end_sec else duration
    timestamps = list(range(start_sec, max(start_sec + 1, int(end)), interval))
    # Cap to 40 frames per run to keep inspection snappy
    if len(timestamps) > 40:
        step = max(interval, int((end - start_sec) / 40))
        timestamps = list(range(start_sec, int(end), step))

    # Bottom-left GTA minimap crop (approx 24% width x 28% height from bottom-left)
    crop_w = int(width * 0.24)
    crop_h = int(height * 0.28)
    crop_y = height - crop_h

    extracted: list[dict[str, Any]] = []
    for ts in timestamps:
        frame_file = frames_dir / f"t{ts:04d}s.jpg"
        mini_file = minimap_dir / f"t{ts:04d}s.jpg"
        r1 = subprocess.run(
            [
                "ffmpeg", "-y", "-ss", str(ts), "-i", str(video_path),
                "-frames:v", "1", "-q:v", "4",
                "-vf", "scale=854:-1",
                str(frame_file),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        if r1.returncode != 0 and not extracted:
            print(f"[ffmpeg] frame warn: {r1.stderr[-250:]}", file=sys.stderr)
        subprocess.run(
            [
                "ffmpeg", "-y", "-ss", str(ts), "-i", str(video_path),
                "-frames:v", "1", "-q:v", "3",
                "-vf", f"crop={crop_w}:{crop_h}:0:{crop_y},scale=384:-1",
                str(mini_file),
            ],
            capture_output=True,
            check=False,
        )
        if frame_file.exists():
            extracted.append({"sec": ts, "frame": str(frame_file), "minimap": str(mini_file)})

    # Build contact sheet storyboard (4 columns)
    storyboard = out_dir / "storyboard.jpg"
    minimap_sheet = out_dir / "minimap_sheet.jpg"
    if extracted:
        rows = (len(extracted) + 3) // 4
        subprocess.run(
            [
                "ffmpeg", "-y",
                "-pattern_type", "glob", "-i", str(frames_dir / "t*s.jpg"),
                "-vf", f"scale=360:-1,tile=4x{rows}",
                "-q:v", "4",
                str(storyboard),
            ],
            capture_output=True,
            check=False,
        )
        subprocess.run(
            [
                "ffmpeg", "-y",
                "-pattern_type", "glob", "-i", str(minimap_dir / "t*s.jpg"),
                "-vf", f"scale=240:-1,tile=5x{(len(extracted) + 4) // 5}",
                "-q:v", "4",
                str(minimap_sheet),
            ],
            capture_output=True,
            check=False,
        )

    return {
        "duration": duration,
        "resolution": f"{width}x{height}",
        "frame_count": len(extracted),
        "timestamps": [e["sec"] for e in extracted],
        "storyboard": str(storyboard) if storyboard.exists() else None,
        "minimap_sheet": str(minimap_sheet) if minimap_sheet.exists() else None,
        "frames_dir": str(frames_dir),
        "minimap_dir": str(minimap_dir),
    }


def cmd_search(args: argparse.Namespace) -> None:
    out_dir = CACHE_DIR / args.location
    out_dir.mkdir(parents=True, exist_ok=True)
    bili_results = search_bilibili(args.bili, limit=args.limit) if args.bili else []
    yt_results = search_youtube(args.yt, limit=args.limit) if args.yt else []
    payload = {
        "location": args.location,
        "bilibili": bili_results,
        "youtube": yt_results,
    }
    out_file = out_dir / "candidates.json"
    out_file.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved {len(bili_results)} Bilibili + {len(yt_results)} YouTube candidates -> {out_file}")
    for label, rows in (("BILIBILI", bili_results[:8]), ("YOUTUBE", yt_results[:8])):
        print(f"\n=== {label} TOP ===")
        for idx, r in enumerate(rows, 1):
            print(f"{idx}. [{r['video_id']}] ({r['duration_sec']}s | {r['play']} views) {r['title']} — {r['author']}")


def _ytdlp_base_cmd(cookies_browser: str | None = "chrome") -> list[str]:
    cmd = ["uvx", "yt-dlp", "--remote-components", "ejs:github", "--no-warnings"] if shutil.which("uvx") else ["yt-dlp", "--no-warnings"]
    if cookies_browser and cookies_browser.lower() != "none":
        cmd += ["--cookies-from-browser", cookies_browser]
    return cmd


def cmd_inspect(args: argparse.Namespace) -> None:
    out_dir = CACHE_DIR / args.location / f"{args.platform}_{args.id}"
    out_dir.mkdir(parents=True, exist_ok=True)
    url = (
        f"https://www.bilibili.com/video/{args.id}"
        if args.platform == "bilibili"
        else f"https://www.youtube.com/watch?v={args.id}"
    )

    meta: dict[str, Any] = {"platform": args.platform, "video_id": args.id, "url": url}
    ytdlp = _ytdlp_base_cmd(args.cookies_browser)
    if args.platform == "bilibili":
        meta.update(fetch_bili_video_detail(args.id))
    else:
        proc = subprocess.run(
            [*ytdlp, "--dump-single-json", "--skip-download", url],
            capture_output=True,
            text=True,
            check=False,
        )
        if proc.returncode == 0 and proc.stdout.strip():
            raw = json.loads(proc.stdout)
            meta.update(
                {
                    "title": raw.get("title", ""),
                    "author": raw.get("channel") or raw.get("uploader") or "",
                    "duration_sec": int(raw.get("duration") or 0),
                    "description": raw.get("description", ""),
                    "chapters": raw.get("chapters") or [],
                }
            )
        # Try fetching subtitles
        subprocess.run(
            [
                *ytdlp, "--skip-download", "--write-sub", "--write-auto-sub",
                "--sub-lang", "en,zh-Hans,zh", "--sub-format", "vtt",
                "-o", str(out_dir / "sub.%(ext)s"),
                url,
            ],
            capture_output=True,
            check=False,
        )

    video_path = out_dir / "video.mp4"
    if not args.no_download and not video_path.exists():
        dl_cmd = [
            *ytdlp,
            "-f", "bestvideo[height<=480][ext=mp4]+bestaudio[ext=m4a]/best[height<=480][ext=mp4]/best[height<=480]",
            "--merge-output-format", "mp4",
            "-o", str(video_path),
        ]
        if args.start or args.end:
            start_s = args.start or 0
            end_s = args.end or (start_s + 300)
            dl_cmd += ["--download-sections", f"*{start_s}-{end_s}"]
        dl_cmd.append(url)
        print(f"Downloading video -> {video_path} ...")
        res = subprocess.run(dl_cmd, capture_output=True, text=True, check=False)
        if res.returncode != 0:
            print(f"[yt-dlp] WARN: {res.stderr[-400:]}", file=sys.stderr)

    if video_path.exists():
        frame_info = extract_frames(
            video_path,
            out_dir,
            interval=args.interval,
            start_sec=0 if (args.start or args.end) else (args.start or 0),
            end_sec=None if (args.start or args.end) else args.end,
        )
        meta["frames"] = frame_info

    meta_file = out_dir / "meta.json"
    meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Inspection complete -> {meta_file}")
    print(json.dumps({k: v for k, v in meta.items() if k not in ("description", "subtitles")}, ensure_ascii=False, indent=2))


def main() -> None:
    load_env()
    parser = argparse.ArgumentParser(description="GTA 6 Stealth Atlas video discovery & inspection pipeline")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_search = sub.add_parser("search", help="Search Bilibili & YouTube for stealth walkthrough videos")
    p_search.add_argument("--location", required=True, help="Location slug (e.g. kingpin-bowling)")
    p_search.add_argument("--bili", nargs="*", default=[], help="Bilibili search keywords")
    p_search.add_argument("--yt", nargs="*", default=[], help="YouTube search keywords")
    p_search.add_argument("--limit", type=int, default=10)
    p_search.set_defaults(func=cmd_search)

    p_inspect = sub.add_parser("inspect", help="Fetch metadata, subtitles, video, keyframes & minimap crops")
    p_inspect.add_argument("--location", required=True)
    p_inspect.add_argument("--platform", choices=["bilibili", "youtube"], required=True)
    p_inspect.add_argument("--id", required=True, help="Bilibili BV id or YouTube video id")
    p_inspect.add_argument("--interval", type=int, default=10, help="Frame extraction interval in seconds")
    p_inspect.add_argument("--start", type=int, default=None, help="Optional start second")
    p_inspect.add_argument("--end", type=int, default=None, help="Optional end second")
    p_inspect.add_argument("--no-download", action="store_true", help="Metadata & subtitles only")
    p_inspect.add_argument("--cookies-browser", default="chrome", help="Browser for yt-dlp cookies (chrome/safari/none)")
    p_inspect.set_defaults(func=cmd_inspect)

    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
