"""Cats letter signup (single opt-in until sending is verified). Emails live only in data/subscribers.jsonl (chmod 600); never logged or shown."""
import hashlib, hmac, json, os, re, secrets, threading, time
DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
FILE = os.path.join(DATA, "subscribers.jsonl")
_lock = threading.Lock(); _hits = {}
EMAIL = re.compile(r"^[A-Za-z0-9._%+\-]{1,64}@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,24}$")
def _read():
    out = []
    try:
        for ln in open(FILE, encoding="utf-8"):
            ln = ln.strip()
            if ln:
                try: out.append(json.loads(ln))
                except Exception: pass
    except FileNotFoundError: pass
    return out
def _write(rows):
    tmp = FILE + ".tmp"
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        for r in rows: f.write(json.dumps(r, ensure_ascii=False) + "\n")
    os.replace(tmp, FILE); os.chmod(FILE, 0o600)
def count():
    return sum(1 for r in _read() if r.get("status") == "subscribed")
def join(ip, body):
    if str(body.get("website") or "").strip(): return 200, {"ok": True, "msg": "Thank you! The cats will be in touch."}  # honeypot: pretend success
    now = time.time(); h = [t for t in _hits.get(ip, []) if now - t < 3600]
    if len(h) >= 5: return 429, {"ok": False, "error": "Too many tries. Please try again later."}
    h.append(now); _hits[ip] = h
    if len(_hits) > 5000: _hits.clear()
    email = str(body.get("email") or "").strip().lower()
    name = re.sub(r"[^\w \-\x27\u00C0-\u024F]", "", str(body.get("first_name") or ""))[:40].strip()
    if not EMAIL.match(email) or len(email) > 120: return 400, {"ok": False, "error": "That email does not look right."}
    if body.get("consent") is not True: return 400, {"ok": False, "error": "Please tick the box so we know you are happy to hear from us."}
    with _lock:
        rows = _read()
        for r in rows:
            if r.get("email") == email:
                if r.get("status") != "subscribed": r["status"] = "subscribed"; r["ts"] = int(now); r["synced"] = False; _write(rows)
                return 200, {"ok": True, "msg": "You are on the list! The cats say thank you."}
        rows.append({"email": email, "first_name": name, "ts": int(now), "status": "subscribed", "optin": "single", "token": secrets.token_urlsafe(24), "synced": False})
        _write(rows)
    return 200, {"ok": True, "msg": "You are on the list! The cats say thank you."}
def unsubscribe(token):
    token = str(token or "")
    if len(token) < 16: return False
    with _lock:
        rows = _read(); hit = False
        for r in rows:
            if hmac.compare_digest(str(r.get("token", "")), token):
                r["status"] = "unsubscribed"; r["unsub_ts"] = int(time.time()); r["synced"] = False; hit = True
        if hit: _write(rows)
    return hit
