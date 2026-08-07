import random
from datetime import datetime
# pyrefly: ignore [missing-import]
from flask_jwt_extended import create_access_token
from models.user import User
from models.password_reset import PasswordResetCode
from models.token_blocklist import TokenBlocklist
from services.user_service import UserService
from utilities.validators import validate_email, validate_phone, validate_password
from utilities.email_utils import send_otp_email
from database import db


class AuthService:
    def __init__(self):
        self.user_service = UserService()

    def register(self, payload):
        name = str(payload.get('name') or payload.get('username') or '').strip()
        email = str(payload.get('email', '')).strip().lower()
        phone = str(payload.get('phone') or '6305302731').strip()
        password = str(payload.get('password', '')).strip()
        role = payload.get('role', 'farmer')
        language = payload.get('language', 'en')

        if not name or not email or not password:
            raise ValueError('Name, email, and password are required')

        if not validate_email(email):
            raise ValueError('Invalid email format')

        if not validate_password(password):
            raise ValueError('Password must be at least 6 characters')


        if self.user_service.get_by_email(email):
            raise ValueError('Email already registered')

        return self.user_service.create_user({
            'name': name,
            'email': email,
            'phone': phone,
            'password': password,
            'role': role,
            'language': language,
            'state': payload.get('state', 'Telangana'),
            'district': payload.get('district', 'Hyderabad'),
            'village': payload.get('village', 'Rajendranagar'),
            'farmer_type': payload.get('farmer_type', 'Small Farmer'),
            'land_area': payload.get('land_area', '2.5 Acres'),
            'crop_type': payload.get('crop_type', 'Rice & Tomato'),
            'irrigation_type': payload.get('irrigation_type', 'Drip Irrigation')
        })

    def login(self, email, password):
        if not email or not password:
            raise ValueError('Email/Mobile and password are required')

        clean_id = str(email).strip()
        clean_password = str(password).strip()

        user = self.user_service.get_by_email_or_phone(clean_id)
        if not user or not user.check_password(clean_password):
            raise ValueError('Invalid email/mobile or password')

        return create_access_token(identity=str(user.id))

    def guest_login(self):
        demo_email = 'pradeepsangu950@gmail.com'
        user = self.user_service.get_by_email(demo_email)
        if not user:
            # Fallback to any first user
            user = User.query.first()
        if not user:
            user = User(
                name='Pradeep Kumar',
                email=demo_email,
                phone='6305302731',
                password='password123',
                role='farmer'
            )
            db.session.add(user)
            db.session.commit()

        return create_access_token(identity=str(user.id))

    def logout(self, jti):
        blocklist = TokenBlocklist(jti=jti)
        db.session.add(blocklist)
        db.session.commit()
        return True


    def forgot_password(self, email):
        if not validate_email(email):
            raise ValueError('Invalid email format')

        user = self.user_service.get_by_email(email)
        if not user:
            raise ValueError('No user found for this email')

        code = self._generate_code()
        reset_record = PasswordResetCode(user_id=user.id, code=code)
        db.session.add(reset_record)
        db.session.commit()
        send_otp_email(email, code)
        return {'message': 'OTP sent to the registered email address'}

    def verify_otp(self, email, code):
        if not validate_email(email) or not code:
            raise ValueError('Email and OTP are required')

        user = self.user_service.get_by_email(email)
        if not user:
            raise ValueError('Invalid email or OTP')

        record = (
            PasswordResetCode.query.filter_by(user_id=user.id, code=code, is_used=False)
            .order_by(PasswordResetCode.created_at.desc())
            .first()
        )

        if not record or not record.is_valid():
            raise ValueError('Invalid or expired OTP')

        return {'message': 'OTP verified successfully'}

    def reset_password(self, email, code, password):
        if not validate_email(email) or not code or not password:
            raise ValueError('Email, OTP, and new password are required')

        if not validate_password(password):
            raise ValueError('Password must be at least 8 characters')

        user = self.user_service.get_by_email(email)
        if not user:
            raise ValueError('No user found for this email')

        record = (
            PasswordResetCode.query.filter_by(user_id=user.id, code=code, is_used=False)
            .order_by(PasswordResetCode.created_at.desc())
            .first()
        )

        if not record or not record.is_valid():
            raise ValueError('Invalid or expired OTP')

        record.mark_used()
        user.set_password(password)
        db.session.add(record)
        db.session.add(user)
        db.session.commit()
        return {'message': 'Password has been updated successfully'}

    def google_login(self, token):
        if not token:
            raise ValueError('Google token is required')

        if '@' not in token:
            raise ValueError('Google token format is not supported in Phase 1')

        email, name = (token.split('|', 1) + ['Google User'])[:2]
        user = self.user_service.get_by_email(email)
        if not user:
            password = self._generate_code(length=12)
            user = self.user_service.create_user({
                'name': name,
                'email': email,
                'phone': '+10000000000',
                'password': password,
                'role': 'farmer',
                'language': 'en'
            })
            user = self.user_service.get_by_email(email)

        return create_access_token(identity=str(user.id))

    def _generate_code(self, length=6):
        return ''.join(str(random.randint(0, 9)) for _ in range(length))
