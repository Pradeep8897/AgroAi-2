from flask import jsonify


def register_error_handlers(app):
    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({'success': False, 'error': 400, 'message': str(error)}), 400

    @app.errorhandler(ValueError)
    def handle_value_error(error):
        return jsonify({'success': False, 'error': 400, 'message': str(error)}), 400

    @app.errorhandler(401)
    def unauthorized(error):
        return jsonify({'success': False, 'error': 401, 'message': str(error)}), 401

    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'success': False, 'error': 404, 'message': 'Resource not found'}), 404

    @app.errorhandler(413)
    def payload_too_large(error):
        return jsonify({'success': False, 'error': 413, 'message': 'Uploaded file is too large'}), 413

    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({'success': False, 'error': 500, 'message': 'An unexpected error occurred'}), 500
