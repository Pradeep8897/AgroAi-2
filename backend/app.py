import os
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
from config.config import Config
from database import db
from middleware.error_handler import register_error_handlers
from middleware.request_logger import register_request_logger
from routes import register_routes
from models.token_blocklist import TokenBlocklist

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '.env'))


def create_app():
    app = Flask(__name__, static_folder=None)
    app.config.from_object(Config)

    app.url_map.strict_slashes = False
    CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)
    jwt = JWTManager(app)


    db.init_app(app)

    @jwt.token_in_blocklist_loader
    def check_token_blocklist(_jwt_header, jwt_payload):
        return TokenBlocklist.query.filter_by(jti=jwt_payload['jti']).first() is not None

    register_request_logger(app)
    register_error_handlers(app)
    register_routes(app)

    @app.route('/')
    def health_check():
        return {'status': 'ok', 'message': 'AgroAI backend is running'}

    return app


if __name__ == '__main__':
    application = create_app()
    application.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=Config.DEBUG)
