from models.prediction_history import PredictionHistory
from database import db


class PredictionHistoryService:
    def save_record(self, user_id, image_path, disease, confidence, treatment):
        record = PredictionHistory(
            user_id=user_id,
            image=image_path,
            disease=disease,
            confidence=confidence,
            treatment=treatment
        )
        db.session.add(record)
        db.session.commit()
        return record

    def get_history(self, user_id):
        return PredictionHistory.query.filter_by(user_id=user_id).order_by(PredictionHistory.created_at.desc()).all()
