from services.admin_service import AdminService


class AdminController:
    def __init__(self):
        self.service = AdminService()

    def dashboard(self):
        return self.service.get_dashboard_metrics()

    def list_farmers(self):
        return [user.to_dict() for user in self.service.list_farmers()]

    def list_users(self):
        return [user.to_dict() for user in self.service.list_users()]

    def get_user(self, user_id):
        return self.service.get_user(user_id).to_dict()

    def update_user(self, user_id, payload):
        return self.service.update_user(user_id, payload).to_dict()

    def delete_user(self, user_id):
        return self.service.delete_user(user_id)

    def list_products(self):
        return [product.to_dict() for product in self.service.list_products()]

    def update_product(self, product_id, payload):
        return self.service.update_product(product_id, payload).to_dict()

    def delete_product(self, product_id):
        return self.service.delete_product(product_id)

    def list_orders(self):
        return [order.to_dict() for order in self.service.list_orders()]

    def update_order(self, order_id, payload):
        return self.service.update_order(order_id, payload).to_dict()

    def list_predictions(self):
        return [p.to_dict() for p in self.service.list_predictions()]

    def delete_prediction(self, prediction_id):
        return self.service.delete_prediction(prediction_id)

    def list_schemes(self):
        return [scheme.to_dict() for scheme in self.service.list_schemes()]

    def create_scheme(self, payload):
        return self.service.create_scheme(payload).to_dict()

    def update_scheme(self, scheme_id, payload):
        return self.service.update_scheme(scheme_id, payload).to_dict()

    def delete_scheme(self, scheme_id):
        return self.service.delete_scheme(scheme_id)

    def list_market_prices(self):
        return [price.to_dict() for price in self.service.list_market_prices()]

    def create_market_price(self, payload):
        return self.service.create_market_price(payload).to_dict()

    def update_market_price(self, price_id, payload):
        return self.service.update_market_price(price_id, payload).to_dict()

    def delete_market_price(self, price_id):
        return self.service.delete_market_price(price_id)
