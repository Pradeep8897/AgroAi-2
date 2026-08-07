from datetime import datetime, timedelta
from database import db


class PasswordResetCode(db.Model):
    __tablename__ = 'password_reset_codes'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    code = db.Column(db.String(16), nullable=False)
    is_used = db.Column(db.Boolean, default=False, nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    expires_at = db.Column(db.DateTime, nullable=False, default=lambda: datetime.utcnow() + timedelta(minutes=15))

    def __init__(self, **kwargs):
        super().__init__(**kwargs)



    def mark_used(self):
        self.is_used = True

    def is_valid(self):
        return not self.is_used and datetime.utcnow() <= self.expires_at
