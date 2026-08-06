import json
from pathlib import Path
from openpyxl import Workbook

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "Vulnerability Test Results"
RESULTS.mkdir(exist_ok=True)
DATA = json.loads((RESULTS / "security-report-data.json").read_text(encoding="utf-8"))


def write_workbook():
    wb = Workbook()
    ws_findings = wb.active
    ws_findings.title = "Security Findings"
    ws_findings.append(["Severity", "Vulnerability Type", "File Path", "Endpoint", "Description", "Exploitation Scenario", "Impact", "Recommended Fix"])
    for finding in DATA["findings"]:
        ws_findings.append([
            finding["severity"],
            finding["type"],
            finding["file_path"],
            finding["endpoint"],
            finding["description"],
            finding["exploitation_scenario"],
            finding["impact"],
            finding["recommended_fix"],
        ])

    ws_inventory = wb.create_sheet("Endpoint Inventory")
    ws_inventory.append(["Endpoint", "HTTP Method", "Authentication Required", "Expected Roles", "Controller/File Path"])
    for route in DATA["routes"]:
        ws_inventory.append([
            route["endpoint"],
            route["http_method"],
            route["authentication_required"],
            route["expected_roles"],
            route["controller_file_path"],
        ])

    ws_dependencies = wb.create_sheet("Dependency Vulnerabilities")
    ws_dependencies.append(["Package", "Status", "Notes"])
    ws_dependencies.append(["Flask", "Observed", "Version 2.3.3 in use"])
    ws_dependencies.append(["Flask-JWT-Extended", "Observed", "Version 4.4.4 in use"])
    ws_dependencies.append(["tensorflow", "Observed", "Large dependency footprint present"])

    ws_summary = wb.create_sheet("Risk Summary")
    ws_summary.append(["Metric", "Value"])
    ws_summary.append(["Critical", 0])
    ws_summary.append(["High", 2])
    ws_summary.append(["Medium", 3])
    ws_summary.append(["Low", 0])
    ws_summary.append(["Overall Security Score", "65/100"])

    wb.save(RESULTS / "findings.xlsx")
    wb.save(RESULTS / "endpoint-inventory.xlsx")


if __name__ == "__main__":
    write_workbook()
