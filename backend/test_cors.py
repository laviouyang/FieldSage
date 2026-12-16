"""
test_cors.py - Which websites may call the backend from a browser (added 2026-12-15, when the
website moved to its own address). No internet; throwaway database.

Run:  python test_cors.py
"""
import os
import tempfile
from pathlib import Path

WORK = Path(tempfile.mkdtemp(prefix="fieldsage_cors_test_"))
os.environ["DATABASE_PATH"] = str(WORK / "test.db")
os.environ["USAGE_LIMITS"] = "on"

from fastapi.testclient import TestClient  # noqa: E402

import main  # noqa: E402

NEW = "https://fieldsage.onrender.com"
OLD = "https://spectralturf-frontend.onrender.com"
passed = 0


def check(name, ok):
    global passed
    assert ok, f"FAILED: {name}"
    passed += 1
    print(f"ok  {name}")


client = TestClient(main.app)
allowed = "access-control-allow-origin"

check("1. the built-in list has the new and the old website address",
      NEW in main.DEFAULT_ORIGINS.split(",") and OLD in main.DEFAULT_ORIGINS.split(","))

site = main.FRONTEND_ORIGINS[0].strip()  # an allowed address (also when .env has its own list)
check("2. an allowed website gets permission",
      client.get("/api/health", headers={"Origin": site}).headers.get(allowed) == site)
check("3. an unknown website does not",
      allowed not in client.get("/api/health", headers={"Origin": "https://example.com"}).headers)

answers = [client.post("/api/auth/login", headers={"Origin": site},
                       json={"username": "nobody_here", "password": "wrong-pass-1"}) for _ in range(6)]
check("4. the 'too many wrong passwords' reply (429) can be read by the website too",
      answers[-1].status_code == 429 and answers[-1].headers.get(allowed) == site)

print(f"\nAll {passed} CORS checks passed.")
