from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from controllers.marketplace_controller import MarketplaceController

marketplace_bp = Blueprint('marketplace', __name__)

controller = MarketplaceController()



def _user_id():
    return get_jwt_identity()


@marketplace_bp.route('/categories', methods=['GET'])
@jwt_required()
def list_categories():
    return jsonify({'categories': controller.list_categories()})


@marketplace_bp.route('/categories', methods=['POST'])
@jwt_required()
def create_category():
    payload = request.get_json(force=True)
    return jsonify({'category': controller.create_category(payload)}), 201


@marketplace_bp.route('/categories/<int:category_id>', methods=['PUT'])
@jwt_required()
def update_category(category_id):
    payload = request.get_json(force=True)
    return jsonify({'category': controller.update_category(category_id, payload)})


@marketplace_bp.route('/categories/<int:category_id>', methods=['DELETE'])
@jwt_required()
def delete_category(category_id):
    return jsonify(controller.delete_category(category_id))


@marketplace_bp.route('/products', methods=['GET'])
@jwt_required()
def list_products():
    filters = {
        'category_id': request.args.get('category_id'),
        'product_type': request.args.get('product_type'),
        'search': request.args.get('search'),
        'min_price': request.args.get('min_price'),
        'max_price': request.args.get('max_price'),
        'available_only': request.args.get('available_only') == 'true'
    }
    return jsonify({'products': controller.list_products(filters)})


@marketplace_bp.route('/products/<int:product_id>', methods=['GET'])
@jwt_required()
def get_product(product_id):
    return jsonify({'product': controller.get_product(product_id)})


@marketplace_bp.route('/products', methods=['POST'])
@jwt_required()
def create_product():
    payload = request.get_json(force=True)
    return jsonify({'product': controller.create_product(payload)}), 201


@marketplace_bp.route('/products/<int:product_id>', methods=['PUT'])
@jwt_required()
def update_product(product_id):
    payload = request.get_json(force=True)
    return jsonify({'product': controller.update_product(product_id, payload)})


@marketplace_bp.route('/products/<int:product_id>', methods=['DELETE'])
@jwt_required()
def delete_product(product_id):
    return jsonify(controller.delete_product(product_id))


@marketplace_bp.route('/cart', methods=['GET'])
@jwt_required()
def get_cart():
    return jsonify({'cart': controller.get_cart(_user_id())})


@marketplace_bp.route('/cart', methods=['POST'])
@jwt_required()
def add_cart_item():
    payload = request.get_json(force=True)
    return jsonify({'cart_item': controller.add_cart_item(_user_id(), payload)}), 201


@marketplace_bp.route('/cart/<int:item_id>', methods=['PUT'])
@jwt_required()
def update_cart_item(item_id):
    payload = request.get_json(force=True)
    return jsonify({'cart_item': controller.update_cart_item(_user_id(), item_id, payload)})


@marketplace_bp.route('/cart/<int:item_id>', methods=['DELETE'])
@jwt_required()
def remove_cart_item(item_id):
    return jsonify(controller.remove_cart_item(_user_id(), item_id))


@marketplace_bp.route('/orders', methods=['GET'])
@jwt_required()
def get_orders():
    return jsonify({'orders': controller.get_orders(_user_id())})


@marketplace_bp.route('/checkout', methods=['POST'])
@jwt_required()
def checkout():
    payload = request.get_json(force=True)
    return jsonify({'order': controller.checkout(_user_id(), payload)})
