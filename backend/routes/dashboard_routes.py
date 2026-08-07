from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from controllers.dashboard_controller import DashboardController


dashboard_bp = Blueprint('dashboard', __name__, url_prefix='')

controller = DashboardController()


@dashboard_bp.route('', methods=['GET'])
@dashboard_bp.route('/', methods=['GET'])
@jwt_required()
def dashboard_overview():
    user_id = get_jwt_identity()
    return jsonify(controller.get_overview(user_id=user_id))


@dashboard_bp.route('/charts', methods=['GET'])
@jwt_required()
def dashboard_charts():
    return jsonify(controller.get_charts())


@dashboard_bp.route('/notifications', methods=['GET'])
@jwt_required()
def dashboard_notifications():
    return jsonify(controller.get_notifications())


@dashboard_bp.route('/quick-actions', methods=['GET'])
@jwt_required()
def dashboard_quick_actions():
    return jsonify(controller.get_quick_actions())
