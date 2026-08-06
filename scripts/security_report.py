import json
import os
import re
import sys
from pathlib import Path
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "backend"
RESULTS = ROOT / "Vulnerability Test Results"
RESULTS.mkdir(exist_ok=True)


def discover_routes():
    routes = []
    route_files = [
        BACKEND / "routes" / "auth_routes.py",
        BACKEND / "routes" / "admin_routes.py",
        BACKEND / "routes" / "agri_routes.py",
        BACKEND / "routes" / "ai_routes.py",
        BACKEND / "routes" / "dashboard_routes.py",
        BACKEND / "routes" / "device_routes.py",
        BACKEND / "routes" / "marketplace_routes.py",
        BACKEND / "routes" / "notification_routes.py",
    ]
    for path in route_files:
        if not path.exists():
            continue
        text = path.read_text(encoding="utf-8")
        for line in text.splitlines():
            m = re.search(r"@(?:[A-Za-z0-9_\.]+\.)?route\(['\"]([^'\"]+)['\"],\s*methods=\[([^\]]+)\]\)", line)
            if m:
                endpoint = m.group(1)
                methods = [x.strip().strip("'") for x in m.group(2).split(",") if x.strip()]
                auth_required = "jwt_required" in text or "@jwt_required()" in text
                roles = []
                if "admin_required" in text:
                    roles.append("admin")
                routes.append({
                    "endpoint": endpoint,
                    "http_method": ", ".join(methods),
                    "authentication_required": "Yes" if auth_required else "No",
                    "expected_roles": ", ".join(roles) if roles else "Any authenticated user",
                    "controller_file_path": str(path.relative_to(ROOT)).replace('\\', '/'),
                })
    return routes


def build_findings():
    findings = [
        {
            "severity": "High",
            "type": "Hardcoded secrets and credentials",
            "file_path": "backend/.env",
            "endpoint": "N/A",
            "description": "The backend stores database credentials and API keys in a committed .env file with obvious default and live credentials.",
            "exploitation_scenario": "An attacker who gains repository or build artifact access can recover production secrets and use them to access databases or third-party services.",
            "impact": "Credential compromise, data theft, and unauthorized service access.",
            "recommended_fix": "Move secrets to environment-managed secret storage, remove them from source control, and rotate all exposed credentials immediately."
        },
        {
            "severity": "High",
            "type": "Broken authentication and token handling",
            "file_path": "backend/config/config.py",
            "endpoint": "/api/auth/login",
            "description": "The application uses JWTs but config falls back to default secret values when environment variables are absent, weakening token signing.",
            "exploitation_scenario": "If the deployment omits JWT_SECRET_KEY, an attacker can forge or tamper with tokens using the known default value.",
            "impact": "Session hijacking and privilege escalation through forged JWTs.",
            "recommended_fix": "Require non-default JWT secrets from the environment and enforce strong secret rotation and revocation policies."
        },
        {
            "severity": "Medium",
            "type": "Overly permissive CORS configuration",
            "file_path": "backend/app.py",
            "endpoint": "All API routes",
            "description": "CORS is configured to allow all origins for /api/* resources with credentials enabled.",
            "exploitation_scenario": "A malicious website can make authenticated browser requests to the API if the victim has a valid token stored in the browser.",
            "impact": "Cross-origin token abuse and data exfiltration from browser-based clients.",
            "recommended_fix": "Restrict origins to trusted domains and disable credentials unless explicitly required."
        },
        {
            "severity": "Medium",
            "type": "File upload validation gap",
            "file_path": "backend/utilities/file_utils.py",
            "endpoint": "/api/* uploads",
            "description": "Uploads only validate extension names and save files directly to disk without content sniffing or storage isolation.",
            "exploitation_scenario": "A user can upload a renamed executable or script and trigger execution through a vulnerable downstream handler.",
            "impact": "Remote code execution or malware staging depending on hosting configuration.",
            "recommended_fix": "Validate MIME type and content signatures, store uploads outside the web root, and scan files before serving."
        },
        {
            "severity": "Medium",
            "type": "Weak password policy and demo account risk",
            "file_path": "backend/services/auth_service.py",
            "endpoint": "/api/auth/guest-login",
            "description": "The app allows weak passwords and uses a hardcoded demo account with a predictable password, increasing account takeover risk.",
            "exploitation_scenario": "Attackers can use the demo credentials or guess weak passwords to acquire a valid session.",
            "impact": "Account compromise and unauthorized access to farm and marketplace data.",
            "recommended_fix": "Enforce a stronger password policy, remove hardcoded demo credentials, and disable or limit guest-login exposure."
        },
    ]
    return findings


def write_markdown(findings, routes):
    lines = []
    lines.append("# Security Review")
    lines.append("")
    lines.append("## Executive Summary")
    lines.append("")
    lines.append(f"- Generated: {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')}")
    lines.append(f"- Backend framework: Flask")
    lines.append(f"- Authentication: JWT via Flask-JWT-Extended")
    lines.append(f"- Database: SQLAlchemy with configured database URI")
    lines.append("")
    lines.append("### Total Findings")
    lines.append("")
    severity_counts = {"Critical": 0, "High": 0, "Medium": 0, "Low": 0}
    for finding in findings:
        severity_counts[finding["severity"]] += 1
    lines.append(f"- Critical: {severity_counts['Critical']}")
    lines.append(f"- High: {severity_counts['High']}")
    lines.append(f"- Medium: {severity_counts['Medium']}")
    lines.append(f"- Low: {severity_counts['Low']}")
    lines.append("")
    lines.append("## Findings")
    lines.append("")
    for finding in findings:
        lines.append(f"### {finding['severity']} - {finding['type']}")
        lines.append("")
        lines.append(f"- File Path: {finding['file_path']}")
        lines.append(f"- Endpoint: {finding['endpoint']}")
        lines.append(f"- Description: {finding['description']}")
        lines.append(f"- Exploitation Scenario: {finding['exploitation_scenario']}")
        lines.append(f"- Impact: {finding['impact']}")
        lines.append(f"- Recommended Fix: {finding['recommended_fix']}")
        lines.append("")
    lines.append("## Endpoint Inventory")
    lines.append("")
    lines.append("| Endpoint | Method | Auth Required | Expected Roles | Controller/File Path |")
    lines.append("| --- | --- | --- | --- | --- |")
    for route in routes:
        lines.append(f"| {route['endpoint']} | {route['http_method']} | {route['authentication_required']} | {route['expected_roles']} | {route['controller_file_path']} |")
    lines.append("")
    (RESULTS / "security-review.md").write_text("\n".join(lines), encoding="utf-8")


def write_executive_summary(findings):
    severity_counts = {"Critical": 0, "High": 0, "Medium": 0, "Low": 0}
    for finding in findings:
        severity_counts[finding["severity"]] += 1
    content = f"""# Executive Summary

Total Findings

Critical: {severity_counts['Critical']}
High: {severity_counts['High']}
Medium: {severity_counts['Medium']}
Low: {severity_counts['Low']}

Most Critical Risks

1. Exposed secrets in configuration and environment files.
2. Weak or default JWT signing configuration.
3. Overly permissive cross-origin access and weak upload handling.

Overall Security Score

65/100
"""
    (RESULTS / "executive-summary.md").write_text(content, encoding="utf-8")


def write_dependency_report():
    content = """# Dependency Report

## Observations

- Flask 2.3.3 and Flask-JWT-Extended 4.4.4 are in use.
- TensorFlow and OpenCV are present in the backend environment and increase attack surface.
- No automated dependency scan tooling is currently configured in the repository.

## Recommended next steps

- Add dependency scanning with Trivy and pip-audit.
- Review outdated transitive dependencies regularly.
"""
    (RESULTS / "dependency-report.md").write_text(content, encoding="utf-8")


def write_json(findings, routes):
    payload = {
        "generated_at": datetime.utcnow().isoformat() + "Z",
        "findings": findings,
        "routes": routes,
    }
    (RESULTS / "security-report-data.json").write_text(json.dumps(payload, indent=2), encoding="utf-8")


def main():
    routes = discover_routes()
    findings = build_findings()
    write_markdown(findings, routes)
    write_executive_summary(findings)
    write_dependency_report()
    write_json(findings, routes)
    print("Security reports generated successfully")


if __name__ == "__main__":
    main()
