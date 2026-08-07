from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.notification_service import NotificationService

notification_bp = Blueprint('notifications', __name__)




@notification_bp.route('/', methods=['GET'])
@jwt_required()
def get_notifications():
    user_id = get_jwt_identity()
    notifications = NotificationService.get_user_notifications(user_id)
    unread_count = NotificationService.get_unread_count(user_id)
    return jsonify({
        'notifications': notifications,
        'unread_count': unread_count
    })


@notification_bp.route('/read', methods=['POST'])
@jwt_required()
def mark_read():
    user_id = get_jwt_identity()
    NotificationService.mark_as_read(user_id)
    return jsonify({'message': 'All notifications marked as read'})


@notification_bp.route('/<int:notification_id>/read', methods=['POST'])
@jwt_required()
def mark_single_read(notification_id):
    user_id = get_jwt_identity()
    NotificationService.mark_as_read(user_id, notification_id)
    return jsonify({'message': 'Notification marked as read'})
