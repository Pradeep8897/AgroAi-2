from database import db
from models.notification import Notification


class NotificationService:

    @staticmethod
    def get_user_notifications(user_id):
        notifications = Notification.query.filter_by(user_id=user_id).order_by(Notification.created_at.desc()).all()
        if not notifications:
            # Seed default system notifications
            defaults = [
                Notification(
                    user_id=user_id,
                    title="Heavy Rain Warning",
                    description="IMD forecasts heavy rain & thunderstorm in Hyderabad & surrounding districts within 24 hours. Ensure adequate field drainage.",
                    type="warning"
                ),
                Notification(
                    user_id=user_id,
                    title="Tomato Price Surge (+12%)",
                    description="Tomato price reached ₹3,800/quintal in Bowenpally Market. Good time for harvest sale.",
                    type="info"
                ),
                Notification(
                    user_id=user_id,
                    title="PM-KISAN 17th Installment Credited",
                    description="Government has credited ₹2,000 to registered farmer bank accounts. Check account statement.",
                    type="success"
                ),
                Notification(
                    user_id=user_id,
                    title="Pest Alert: Fall Armyworm",
                    description="Fall armyworm incidence reported in nearby maize fields. Check lower leaf surfaces.",
                    type="danger"
                )
            ]
            for d in defaults:
                db.session.add(d)
            db.session.commit()
            notifications = defaults

        return [n.to_dict() for n in notifications]

    @staticmethod
    def get_unread_count(user_id):
        return Notification.query.filter_by(user_id=user_id, is_read=False).count()

    @staticmethod
    def mark_as_read(user_id, notification_id=None):
        if notification_id:
            item = Notification.query.filter_by(id=notification_id, user_id=user_id).first()
            if item:
                item.is_read = True
        else:
            Notification.query.filter_by(user_id=user_id, is_read=False).update({'is_read': True})
        db.session.commit()
        return True
