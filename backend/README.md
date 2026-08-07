# AgroAI Backend

The backend is a Flask API designed for enterprise-grade smart farming solutions. Phase 1 includes architecture for authentication, device tracking, AI inference placeholders, and modular application structure.

## Structure

- `app.py` — application factory and startup logic
- `config/` — environment-aware settings
- `database.py` — SQLAlchemy database instance
- `models/` — persistent ORM models
- `controllers/` — application logic and request coordination
- `services/` — domain services and business rules
- `routes/` — route definitions and blueprints
- `middleware/` — logging and error handling
- `utilities/` — common helpers
- `ai_models/` — placeholder AI model storage
- `uploads/` — upload storage path

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   python app.py
   ```
