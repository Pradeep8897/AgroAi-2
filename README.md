# AgroAI Platform

AgroAI is a production-oriented smart farming platform built with React, Vite, Tailwind CSS, Flask, SQLAlchemy, JWT authentication, TensorFlow, and OpenCV.

## Security Review Assets

This workspace now includes a static security assessment workflow and generated reports for the backend API.

- Security report generator: [scripts/security_report.py](scripts/security_report.py)
- GitHub Actions workflow: [.github/workflows/security-review.yml](.github/workflows/security-review.yml)
- Generated reports: [Vulnerability Test Results](Vulnerability%20Test%20Results)

## Run the security review locally

```bash
python scripts/security_report.py
```

## Notes

The generated report is based on static inspection of the Flask backend and highlights configuration, authentication, CORS, and upload risks that should be reviewed before production deployment.
