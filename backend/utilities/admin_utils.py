from functools import wraps
from flask import jsonify
from flask_jwt_extended import get_jwt_identity
from models.user import User


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user_id = get_jwt_identity()
        user = User.query.get(int(user_id)) if user_id else None
        if not user or user.role != 'admin':
            return jsonify({'message': 'Admin privileges required'}), 403
        return fn(*args, **kwargs)

    return wrapper
