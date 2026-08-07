from database import db
from models.user import User
from models.product import Product
from models.order import Order
from models.prediction_history import PredictionHistory
from models.password_reset import PasswordResetCode
from models.price_tracker import PriceTracker
from models.government_scheme import GovernmentScheme


class AdminService:
    def get_dashboard_metrics(self):
        return {
            'farmers': User.query.filter_by(role='farmer').count(),
            'users': User.query.count(),
            'products': Product.query.count(),
            'orders': Order.query.count(),
            'predictions': PredictionHistory.query.count(),
            'schemes': GovernmentScheme.query.count(),
            'market_prices': PriceTracker.query.count()
        }

    def list_farmers(self):
        return User.query.filter_by(role='farmer').order_by(User.created_at.desc()).all()

    def list_users(self):
        return User.query.order_by(User.created_at.desc()).all()

    def get_user(self, user_id):
        return User.query.get_or_404(user_id)

    def update_user(self, user_id, payload):
        user = User.query.get_or_404(user_id)
        user.name = payload.get('name', user.name)
        user.email = payload.get('email', user.email)
        user.phone = payload.get('phone', user.phone)
        user.role = payload.get('role', user.role)
        db.session.commit()
        return user

    def delete_user(self, user_id):
        user = User.query.get_or_404(user_id)
        db.session.delete(user)
        db.session.commit()
        return {'message': 'User deleted'}

    def list_products(self):
        return Product.query.order_by(Product.created_at.desc()).all()

    def update_product(self, product_id, payload):
        product = Product.query.get_or_404(product_id)
        product.title = payload.get('title', product.title)
        product.description = payload.get('description', product.description)
        product.price = float(payload.get('price', product.price))
        product.inventory = int(payload.get('inventory', product.inventory))
        product.image_url = payload.get('image_url', product.image_url)
        db.session.commit()
        return product

    def delete_product(self, product_id):
        product = Product.query.get_or_404(product_id)
        db.session.delete(product)
        db.session.commit()
        return {'message': 'Product deleted'}

    def list_orders(self):
        return Order.query.order_by(Order.created_at.desc()).all()

    def update_order(self, order_id, payload):
        order = Order.query.get_or_404(order_id)
        order.status = payload.get('status', order.status)
        db.session.commit()
        return order

    def list_predictions(self):
        return PredictionHistory.query.order_by(PredictionHistory.created_at.desc()).all()

    def delete_prediction(self, prediction_id):
        prediction = PredictionHistory.query.get_or_404(prediction_id)
        db.session.delete(prediction)
        db.session.commit()
        return {'message': 'Prediction deleted'}

    def list_schemes(self):
        return GovernmentScheme.query.order_by(GovernmentScheme.created_at.desc()).all()

    def create_scheme(self, payload):
        scheme = GovernmentScheme(
            title=payload.get('title'),
            description=payload.get('description'),
            link=payload.get('link')
        )
        db.session.add(scheme)
        db.session.commit()
        return scheme

    def update_scheme(self, scheme_id, payload):
        scheme = GovernmentScheme.query.get_or_404(scheme_id)
        scheme.title = payload.get('title', scheme.title)
        scheme.description = payload.get('description', scheme.description)
        scheme.link = payload.get('link', scheme.link)
        db.session.commit()
        return scheme

    def delete_scheme(self, scheme_id):
        scheme = GovernmentScheme.query.get_or_404(scheme_id)
        db.session.delete(scheme)
        db.session.commit()
        return {'message': 'Scheme deleted'}

    def list_market_prices(self):
        return PriceTracker.query.order_by(PriceTracker.created_at.desc()).all()

    def create_market_price(self, payload):
        price = PriceTracker(
            crop_name=payload.get('crop_name'),
            price=payload.get('price'),
            market=payload.get('market')
        )
        db.session.add(price)
        db.session.commit()
        return price

    def update_market_price(self, price_id, payload):
        price = PriceTracker.query.get_or_404(price_id)
        price.crop_name = payload.get('crop_name', price.crop_name)
        price.price = float(payload.get('price', price.price))
        price.market = payload.get('market', price.market)
        db.session.commit()
        return price

    def delete_market_price(self, price_id):
        price = PriceTracker.query.get_or_404(price_id)
        db.session.delete(price)
        db.session.commit()
        return {'message': 'Market price record deleted'}
