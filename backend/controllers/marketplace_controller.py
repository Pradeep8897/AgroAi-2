from services.marketplace_service import MarketplaceService


class MarketplaceController:
    def __init__(self):
        self.service = MarketplaceService()

    def list_categories(self):
        return [category.to_dict() for category in self.service.list_categories()]

    def create_category(self, payload):
        return self.service.create_category(payload).to_dict()

    def update_category(self, category_id, payload):
        return self.service.update_category(category_id, payload).to_dict()

    def delete_category(self, category_id):
        return self.service.delete_category(category_id)

    def list_products(self, filters):
        return [product.to_dict() for product in self.service.list_products(filters)]

    def get_product(self, product_id):
        return self.service.get_product(product_id).to_dict()

    def create_product(self, payload):
        return self.service.create_product(payload).to_dict()

    def update_product(self, product_id, payload):
        return self.service.update_product(product_id, payload).to_dict()

    def delete_product(self, product_id):
        return self.service.delete_product(product_id)

    def get_cart(self, user_id):
        return self.service.get_cart(user_id)

    def add_cart_item(self, user_id, payload):
        return self.service.add_cart_item(user_id, payload).to_dict()

    def update_cart_item(self, user_id, item_id, payload):
        return self.service.update_cart_item(user_id, item_id, payload).to_dict()

    def remove_cart_item(self, user_id, item_id):
        return self.service.remove_cart_item(user_id, item_id)

    def get_orders(self, user_id):
        return [order.to_dict() for order in self.service.get_orders(user_id)]

    def checkout(self, user_id, payload):
        return self.service.checkout(user_id, payload).to_dict()

