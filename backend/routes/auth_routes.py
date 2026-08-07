from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from controllers.auth_controller import AuthController


auth_bp = Blueprint('auth', __name__)

controller = AuthController()



@auth_bp.route('/register', methods=['POST'])
def register():
    payload = request.get_json(force=True)
    user = controller.register(payload)
    return jsonify({'user': user}), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    payload = request.get_json(force=True)
    email = payload.get('email')
    password = payload.get('password')

    token = controller.login(email, password)
    return jsonify({'access_token': token})


@auth_bp.route('/guest-login', methods=['POST'])
def guest_login():
    access_token = controller.guest_login()
    return jsonify({'access_token': access_token})



@auth_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    jti = get_jwt()['jti']
    controller.logout(jti)
    return jsonify({'message': 'Successfully logged out'})


@auth_bp.route('/forgot-password', methods=['POST'])
def forgot_password():
    payload = request.get_json(force=True)
    email = payload.get('email')
    result = controller.forgot_password(email)
    return jsonify(result)


@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    payload = request.get_json(force=True)
    email = payload.get('email')
    code = payload.get('code')
    result = controller.verify_otp(email, code)
    return jsonify(result)


@auth_bp.route('/reset-password', methods=['POST'])
def reset_password():
    payload = request.get_json(force=True)
    email = payload.get('email')
    code = payload.get('code')
    password = payload.get('password')
    result = controller.reset_password(email, code, password)
    return jsonify(result)


@auth_bp.route('/google-login', methods=['POST'])
def google_login():
    payload = request.get_json(force=True)
    token = payload.get('token')
    access_token = controller.google_login(token)
    return jsonify({'access_token': access_token})


@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    user_id = get_jwt_identity()
    user = controller.get_profile(user_id)
    return jsonify({'user': user})


@auth_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    user_id = get_jwt_identity()
    payload = request.get_json(force=True)
    user = controller.update_profile(user_id, payload)
    return jsonify({'user': user, 'message': 'Profile updated successfully'})


@auth_bp.route('/change-password', methods=['POST'])
@jwt_required()
def change_password():
    user_id = get_jwt_identity()
    payload = request.get_json(force=True)
    current_password = payload.get('current_password')
    new_password = payload.get('new_password')
    result = controller.change_password(user_id, current_password, new_password)
    return jsonify(result)

