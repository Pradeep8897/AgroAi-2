from database import db
from models.user import User


class UserService:
    def get_by_email(self, email):
        if not email:
            return None
        clean_email = str(email).strip().lower()
        return User.query.filter(db.func.lower(User.email) == clean_email).first()

    def get_by_email_or_phone(self, identifier):
        if not identifier:
            return None
        clean_id = str(identifier).strip()
        user = User.query.filter(db.func.lower(User.email) == clean_id.lower()).first()
        if not user:
            user = User.query.filter(User.phone == clean_id).first()
        return user

    def get_by_id(self, user_id):
        return User.query.get(int(user_id)) if user_id else None

    def create_user(self, payload):
        raw_email = payload.get('email', '')
        clean_email = str(raw_email).strip().lower() if raw_email else ''
        existing = self.get_by_email(clean_email)
        if existing:
            raise ValueError('Email already registered')

        user = User(
            name=str(payload.get('name', '')).strip(),
            email=clean_email,
            phone=str(payload.get('phone', '')).strip(),
            password=str(payload.get('password', '')).strip(),
            role=payload.get('role', 'farmer'),
            language=payload.get('language', 'en'),
            state=payload.get('state', 'Telangana'),
            district=payload.get('district', 'Hyderabad'),
            village=payload.get('village', 'Rajendranagar'),
            farmer_type=payload.get('farmer_type', 'Small Farmer'),
            land_area=payload.get('land_area', '2.5 Acres'),
            crop_type=payload.get('crop_type', 'Rice & Tomato'),
            irrigation_type=payload.get('irrigation_type', 'Drip Irrigation')
        )

        db.session.add(user)
        db.session.commit()
        return user.to_dict()

    def update_user(self, user_id, payload):
        user = self.get_by_id(user_id)
        if not user:
            raise ValueError('User not found')

        if 'name' in payload and payload['name']:
            user.name = str(payload['name']).strip()
        if 'phone' in payload and payload['phone']:
            user.phone = str(payload['phone']).strip()
        if 'state' in payload and payload['state']:
            user.state = payload['state']
        if 'district' in payload and payload['district']:
            user.district = payload['district']
        if 'village' in payload and payload['village']:
            user.village = payload['village']
        if 'farmer_type' in payload and payload['farmer_type']:
            user.farmer_type = payload['farmer_type']
        if 'land_area' in payload and payload['land_area']:
            user.land_area = payload['land_area']
        if 'crop_type' in payload and payload['crop_type']:
            user.crop_type = payload['crop_type']
        if 'irrigation_type' in payload and payload['irrigation_type']:
            user.irrigation_type = payload['irrigation_type']
        if 'language' in payload and payload['language']:
            user.language = payload['language']
        if 'aadhaar' in payload and payload['aadhaar']:
            user.aadhaar = str(payload['aadhaar']).strip()
        if 'soil_type' in payload and payload['soil_type']:
            user.soil_type = payload['soil_type']
        if 'profile_photo' in payload:
            user.profile_photo = payload['profile_photo']

        db.session.commit()
        return user.to_dict()

    def change_password(self, user_id, current_password, new_password):
        user = self.get_by_id(user_id)
        if not user:
            raise ValueError('User not found')

        if not user.check_password(current_password):
            raise ValueError('Current password is incorrect')

        if not new_password or len(new_password) < 6:
            raise ValueError('New password must be at least 6 characters')

        user.set_password(new_password)
        db.session.commit()
        return {'message': 'Password updated successfully'}

