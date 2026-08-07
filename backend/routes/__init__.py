from .auth_routes import auth_bp
from .device_routes import device_bp
from .ai_routes import ai_bp
from .dashboard_routes import dashboard_bp
from .marketplace_routes import marketplace_bp
from .admin_routes import admin_bp
from .agri_routes import agri_bp
from .notification_routes import notification_bp


def register_routes(app):
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(device_bp, url_prefix='/api/devices')
    app.register_blueprint(ai_bp, url_prefix='/api/ai')
    app.register_blueprint(dashboard_bp, url_prefix='/api/dashboard')
    app.register_blueprint(marketplace_bp, url_prefix='/api/marketplace')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(agri_bp, url_prefix='/api/agri')
    app.register_blueprint(notification_bp, url_prefix='/api/notifications')

