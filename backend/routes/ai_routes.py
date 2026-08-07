from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from controllers.ai_controller import AIController


ai_bp = Blueprint('ai', __name__)

controller = AIController()



def _current_user_id():
    return get_jwt_identity()


@ai_bp.route('/upload', methods=['POST'])
@jwt_required()
def upload_image():
    user_id = _current_user_id()
    result = controller.upload_image(request.files, user_id)
    return jsonify(result)


@ai_bp.route('/predict', methods=['POST'])
@jwt_required()
def predict():
    user_id = _current_user_id()
    payload = request.get_json(force=True)
    result = controller.predict(payload, user_id)
    return jsonify({'result': result})


@ai_bp.route('/history', methods=['GET'])
@jwt_required()
def history():
    user_id = _current_user_id()
    result = controller.get_history(user_id)
    return jsonify({'history': result})


@ai_bp.route('/infer', methods=['POST'])
@jwt_required()
def infer():
    user_id = _current_user_id()
    payload = request.get_json(force=True)
    result = controller.run_inference(payload, user_id)
    return jsonify({'result': result})


@ai_bp.route('/crop-recommendation', methods=['POST'])
@jwt_required()
def crop_recommendation():
    user_id = _current_user_id()
    payload = request.get_json(force=True)
    result = controller.recommend_crop(payload, user_id)
    return jsonify({'recommendation': result})


@ai_bp.route('/fertilizer-recommendation', methods=['POST'])
@jwt_required()
def fertilizer_recommendation():
    payload = request.get_json(force=True)
    result = controller.recommend_fertilizer(payload)
    return jsonify({'recommendation': result})

