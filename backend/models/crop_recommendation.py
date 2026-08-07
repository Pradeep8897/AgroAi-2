from datetime import datetime
from database import db


class CropRecommendation(db.Model):
    __tablename__ = 'crop_recommendations'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    n_val = db.Column(db.Float, nullable=False)
    p_val = db.Column(db.Float, nullable=False)
    k_val = db.Column(db.Float, nullable=False)
    temperature = db.Column(db.Float, nullable=False)
    humidity = db.Column(db.Float, nullable=False)
    rainfall = db.Column(db.Float, nullable=False)
    ph_val = db.Column(db.Float, nullable=False)
    recommended_crop = db.Column(db.String(128), nullable=False)
    confidence = db.Column(db.Float, nullable=False)
    expected_yield = db.Column(db.String(128), nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)

    def __init__(self, **kwargs):
        super().__init__(**kwargs)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'n_val': self.n_val,
            'p_val': self.p_val,
            'k_val': self.k_val,
            'temperature': self.temperature,
            'humidity': self.humidity,
            'rainfall': self.rainfall,
            'ph_val': self.ph_val,
            'recommended_crop': self.recommended_crop,
            'confidence': self.confidence,
            'expected_yield': self.expected_yield,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
