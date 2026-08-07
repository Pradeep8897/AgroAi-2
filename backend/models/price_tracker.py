from datetime import datetime
from database import db


class PriceTracker(db.Model):
    __tablename__ = 'price_tracker'

    id = db.Column(db.Integer, primary_key=True)
    crop_name = db.Column(db.String(255), nullable=False)
    price = db.Column(db.Float, nullable=False)
    market = db.Column(db.String(255), nullable=True)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)

    def __init__(self, **kwargs):
        super().__init__(**kwargs)

    def to_dict(self):
        return {
            'id': self.id,
            'crop_name': self.crop_name,
            'price': self.price,
            'market': self.market,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
