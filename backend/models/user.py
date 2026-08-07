from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
from database import db


class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(128), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    phone = db.Column(db.String(32), nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(64), default='farmer', nullable=False)
    language = db.Column(db.String(16), default='en', nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)

    # Extended Farmer Profile Fields
    state = db.Column(db.String(128), default='Telangana')
    district = db.Column(db.String(128), default='Hyderabad')
    village = db.Column(db.String(128), default='Rajendranagar')
    farmer_type = db.Column(db.String(64), default='Small Farmer')
    land_area = db.Column(db.String(64), default='2.5 Acres')
    crop_type = db.Column(db.String(128), default='Rice & Tomato')
    irrigation_type = db.Column(db.String(128), default='Drip Irrigation')
    farmer_id = db.Column(db.String(64), default='FARM-2026-089')
    aadhaar = db.Column(db.String(32), default='987654321098')
    soil_type = db.Column(db.String(64), default='Red Clay Loam')
    profile_photo = db.Column(db.String(255), default='')

    def __init__(self, name, email, phone, password, role='farmer', language='en',
                 state='Telangana', district='Hyderabad', village='Rajendranagar',
                 farmer_type='Small Farmer', land_area='2.5 Acres',
                 crop_type='Rice & Tomato', irrigation_type='Drip Irrigation',
                 farmer_id=None, aadhaar='987654321098', soil_type='Red Clay Loam', profile_photo=''):
        self.name = name
        self.email = email
        self.phone = phone
        self.password_hash = generate_password_hash(password)
        self.role = role
        self.language = language
        self.state = state
        self.district = district
        self.village = village
        self.farmer_type = farmer_type
        self.land_area = land_area
        self.crop_type = crop_type
        self.irrigation_type = irrigation_type
        self.farmer_id = farmer_id or f"FARM-2026-{abs(hash(email)) % 900 + 100}"
        self.aadhaar = aadhaar
        self.soil_type = soil_type
        self.profile_photo = profile_photo

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    @property
    def masked_aadhaar(self):
        raw = str(self.aadhaar or '987654321098').replace('-', '').replace(' ', '')
        if len(raw) >= 12:
            return f"XXXX-XXXX-{raw[-4:]}"
        elif len(raw) >= 4:
            return f"XXXX-XXXX-{raw[-4:]}"
        return "XXXX-XXXX-1098"

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'role': self.role,
            'language': self.language or 'en',
            'state': self.state or 'Telangana',
            'district': self.district or 'Hyderabad',
            'village': self.village or 'Rajendranagar',
            'farmer_type': self.farmer_type or 'Small Farmer',
            'land_area': self.land_area or '2.5 Acres',
            'crop_type': self.crop_type or 'Rice & Tomato',
            'irrigation_type': self.irrigation_type or 'Drip Irrigation',
            'farmer_id': self.farmer_id or f"FARM-2026-{self.id + 100}",
            'aadhaar': self.aadhaar or '987654321098',
            'aadhaar_masked': self.masked_aadhaar,
            'soil_type': self.soil_type or 'Red Clay Loam',
            'profile_photo': self.profile_photo or '',
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
