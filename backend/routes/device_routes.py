from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from controllers.device_controller import DeviceController


device_bp = Blueprint('devices', __name__)
controller = DeviceController()


@device_bp.route('/', methods=['GET'])
@jwt_required()
def get_devices():
    devices = controller.list_devices()
    return jsonify({'devices': devices})


@device_bp.route('/', methods=['POST'])
@jwt_required()
def create_device():
    payload = request.get_json(force=True)
    device = controller.create_device(payload)
    return jsonify({'device': device}), 201
