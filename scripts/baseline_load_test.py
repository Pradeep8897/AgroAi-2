import json
import os
import statistics
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "Vulnerability Test Results"
RESULTS.mkdir(exist_ok=True)

TARGET_URL = os.getenv("TARGET_URL", "http://127.0.0.1:5000/")
VUSERS = int(os.getenv("VUSERS", "100"))
DURATION_SECONDS = int(os.getenv("DURATION_SECONDS", "60"))
TIMEOUT_SECONDS = float(os.getenv("TIMEOUT_SECONDS", "5"))

lock = threading.Lock()
latencies = []
errors = []
request_count = 0
start_time = None


def worker(worker_id):
    global request_count, start_time
    session = requests.Session()
    session.headers.update({"User-Agent": f"baseline-load-test/{worker_id}"})
    end_time = time.time() + DURATION_SECONDS
    while time.time() < end_time:
        try:
            t0 = time.time()
            resp = session.get(TARGET_URL, timeout=TIMEOUT_SECONDS)
            elapsed_ms = (time.time() - t0) * 1000
            with lock:
                latencies.append(elapsed_ms)
                request_count += 1
            if resp.status_code >= 400:
                with lock:
                    errors.append(f"status={resp.status_code}")
        except Exception as exc:
            with lock:
                errors.append(str(exc))
        time.sleep(0.01)


def run_test():
    global start_time
    start_time = time.time()
    with ThreadPoolExecutor(max_workers=VUSERS) as executor:
        futures = [executor.submit(worker, idx) for idx in range(VUSERS)]
        for future in as_completed(futures):
            future.result()


def summarize():
    duration = time.time() - start_time
    if not latencies:
        return {"error": "No successful requests"}
    avg = statistics.mean(latencies)
    p95 = statistics.quantiles(latencies, n=100)[94] if len(latencies) >= 95 else max(latencies)
    p99 = statistics.quantiles(latencies, n=100)[98] if len(latencies) >= 99 else max(latencies)
    return {
        "target_url": TARGET_URL,
        "virtual_users": VUSERS,
        "duration_seconds": round(duration, 2),
        "requests": request_count,
        "requests_per_second": round(request_count / duration, 2),
        "average_latency_ms": round(avg, 2),
        "min_latency_ms": round(min(latencies), 2),
        "max_latency_ms": round(max(latencies), 2),
        "p95_latency_ms": round(p95, 2),
        "p99_latency_ms": round(p99, 2),
        "errors": len(errors),
    }


def main():
    run_test()
    summary = summarize()
    print(json.dumps(summary, indent=2))
    (RESULTS / "load-test-results.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
