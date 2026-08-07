import os
from dotenv import load_dotenv

# Load .env from the backend folder
basedir = os.path.abspath(os.path.dirname(__file__))
env_path = os.path.join(os.path.dirname(basedir), ".env")
load_dotenv(env_path)

print("Loading .env from:", env_path)
print("DATABASE_URL =", os.getenv("DATABASE_URL"))

print("=" * 60)
print("DATABASE_URL from .env:")
print(os.getenv("DATABASE_URL"))
print("=" * 60)


class Config:
    FLASK_ENV = os.getenv("FLASK_ENV", "production")
    DEBUG = os.getenv("DEBUG", "False").lower() in ["true", "1", "yes"]

    SECRET_KEY = os.getenv("SECRET_KEY", "super-secret-key")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "super-jwt-secret-key")

    DATABASE_URL = os.getenv("DATABASE_URL", "").strip()
    if not DATABASE_URL:
        default_db_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "agroai.db")
        DATABASE_URL = f"sqlite:///{default_db_path}"
    elif DATABASE_URL.startswith("postgres://"):
        DATABASE_URL = DATABASE_URL.replace(
            "postgres://",
            "postgresql://",
            1
        )

    SQLALCHEMY_DATABASE_URI = DATABASE_URL

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    UPLOAD_FOLDER = os.getenv("UPLOAD_FOLDER", "uploads")

    MAX_CONTENT_LENGTH = 16 * 1024 * 1024