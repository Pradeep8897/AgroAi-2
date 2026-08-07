from datetime import datetime
from database import db


class GovernmentScheme(db.Model):
    __tablename__ = 'government_schemes'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=True)
    eligibility = db.Column(db.Text, nullable=True)
    benefits = db.Column(db.Text, nullable=True)
    documents_required = db.Column(db.Text, nullable=True)
    application_link = db.Column(db.String(512), nullable=True)
    category = db.Column(db.String(128), default='General Agriculture')
    last_updated = db.Column(db.String(64), default='2026-08-01')
    link = db.Column(db.String(512), nullable=True)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)

    def __init__(self, **kwargs):
        super().__init__(**kwargs)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'eligibility': self.eligibility or 'All registered small/marginal farmers with valid land records.',
            'benefits': self.benefits or 'Financial support, subsidy up to 50% on equipment and seeds.',
            'documents_required': self.documents_required or 'Aadhaar Card, Land Pattadar Passbook, Bank Passbook, Passport Photo',
            'application_link': self.application_link or self.link or 'https://pmkisan.gov.in',
            'category': self.category or 'General Agriculture',
            'last_updated': self.last_updated or '2026-08-01',
            'link': self.link or self.application_link or 'https://pmkisan.gov.in',
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

