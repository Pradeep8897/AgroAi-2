import re

EMAIL_PATTERN = re.compile(r'^[\w\.-]+@[\w\.-]+\.[a-zA-Z]{2,}$')
PHONE_PATTERN = re.compile(r'^(\+\d{1,3})?\s?\d{7,15}$')


def validate_email(email):
    if not email or not EMAIL_PATTERN.match(email):
        return False
    return True


def validate_phone(phone):
    if not phone or not PHONE_PATTERN.match(phone):
        return False
    return True


def validate_password(password):
    return bool(password and len(password) >= 8)
