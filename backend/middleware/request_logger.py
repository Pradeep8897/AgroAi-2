import logging


def register_request_logger(app):
    handler = logging.StreamHandler()
    handler.setLevel(logging.INFO)
    formatter = logging.Formatter(
        '%(asctime)s - %(levelname)s - %(message)s'
    )
    handler.setFormatter(formatter)
    app.logger.addHandler(handler)

    @app.before_request
    def log_request():
        app.logger.info('Request: %s %s', __import__('flask').request.method, __import__('flask').request.path)
