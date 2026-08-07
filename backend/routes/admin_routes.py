from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from controllers.admin_controller import AdminController
from utilities.admin_utils import admin_required

admin_bp = Blueprint('admin', __name__)

controller = AdminController()



@admin_bp.route('/dashboard', methods=['GET'])
@jwt_required()
@admin_required
def admin_dashboard():
    return jsonify(controller.dashboard())


@admin_bp.route('/farmers', methods=['GET'])
@jwt_required()
@admin_required
def list_farmers():
    return jsonify({'farmers': controller.list_farmers()})


@admin_bp.route('/users', methods=['GET'])
@jwt_required()
@admin_required
def list_users():
    return jsonify({'users': controller.list_users()})


@admin_bp.route('/users/<int:user_id>', methods=['GET'])
@jwt_required()
@admin_required
def get_user(user_id):
    return jsonify({'user': controller.get_user(user_id)})


@admin_bp.route('/users/<int:user_id>', methods=['PUT'])
@jwt_required()
@admin_required
def update_user(user_id):
    payload = request.get_json(force=True)
    return jsonify({'user': controller.update_user(user_id, payload)})


@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_user(user_id):
    return jsonify(controller.delete_user(user_id))


@admin_bp.route('/products', methods=['GET'])
@jwt_required()
@admin_required
def list_products():
    return jsonify({'products': controller.list_products()})


@admin_bp.route('/products/<int:product_id>', methods=['PUT'])
@jwt_required()
@admin_required
def update_product(product_id):
    payload = request.get_json(force=True)
    return jsonify({'product': controller.update_product(product_id, payload)})


@admin_bp.route('/products/<int:product_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_product(product_id):
    return jsonify(controller.delete_product(product_id))


@admin_bp.route('/orders', methods=['GET'])
@jwt_required()
@admin_required
def list_orders():
    return jsonify({'orders': controller.list_orders()})


@admin_bp.route('/orders/<int:order_id>', methods=['PUT'])
@jwt_required()
@admin_required
def update_order(order_id):
    payload = request.get_json(force=True)
    return jsonify({'order': controller.update_order(order_id, payload)})


@admin_bp.route('/predictions', methods=['GET'])
@jwt_required()
@admin_required
def list_predictions():
    return jsonify({'predictions': controller.list_predictions()})


@admin_bp.route('/predictions/<int:prediction_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_prediction(prediction_id):
    return jsonify(controller.delete_prediction(prediction_id))


@admin_bp.route('/schemes', methods=['GET'])
@jwt_required()
@admin_required
def list_schemes():
    return jsonify({'schemes': controller.list_schemes()})


@admin_bp.route('/schemes', methods=['POST'])
@jwt_required()
@admin_required
def create_scheme():
    payload = request.get_json(force=True)
    return jsonify({'scheme': controller.create_scheme(payload)}), 201


@admin_bp.route('/schemes/<int:scheme_id>', methods=['PUT'])
@jwt_required()
@admin_required
def update_scheme(scheme_id):
    payload = request.get_json(force=True)
    return jsonify({'scheme': controller.update_scheme(scheme_id, payload)})


@admin_bp.route('/schemes/<int:scheme_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_scheme(scheme_id):
    return jsonify(controller.delete_scheme(scheme_id))


@admin_bp.route('/market-prices', methods=['GET'])
@jwt_required()
@admin_required
def list_market_prices():
    return jsonify({'market_prices': controller.list_market_prices()})


@admin_bp.route('/market-prices', methods=['POST'])
@jwt_required()
@admin_required
def create_market_price():
    payload = request.get_json(force=True)
    return jsonify({'market_price': controller.create_market_price(payload)}), 201


@admin_bp.route('/market-prices/<int:price_id>', methods=['PUT'])
@jwt_required()
@admin_required
def update_market_price(price_id):
    payload = request.get_json(force=True)
    return jsonify({'market_price': controller.update_market_price(price_id, payload)})


@admin_bp.route('/market-prices/<int:price_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_market_price(price_id):
    return jsonify(controller.delete_market_price(price_id))
