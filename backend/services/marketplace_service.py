from datetime import datetime
from database import db
from models.category import Category
from models.product import Product
from models.cart_item import CartItem
from models.order import Order
from models.order_item import OrderItem


class MarketplaceService:
    def list_categories(self):
        return Category.query.order_by(Category.name).all()

    def create_category(self, payload):
        category = Category(
            name=payload.get('name'),
            description=payload.get('description')
        )
        db.session.add(category)
        db.session.commit()
        return category

    def update_category(self, category_id, payload):
        category = Category.query.get_or_404(category_id)
        category.name = payload.get('name', category.name)
        category.description = payload.get('description', category.description)
        db.session.commit()
        return category

    def delete_category(self, category_id):
        category = Category.query.get_or_404(category_id)
        db.session.delete(category)
        db.session.commit()
        return {'message': 'Category deleted'}

    def list_products(self, filters):
        query = Product.query
        category_id = filters.get('category_id')
        product_type = filters.get('product_type')
        search_value = filters.get('search')
        min_price = filters.get('min_price')
        max_price = filters.get('max_price')

        if category_id not in (None, ''):
            query = query.filter_by(category_id=category_id)
        if product_type not in (None, ''):
            query = query.filter_by(product_type=product_type)
        if search_value not in (None, ''):
            search = f"%{search_value}%"
            query = query.filter(Product.title.ilike(search) | Product.description.ilike(search))
        if min_price not in (None, ''):
            query = query.filter(Product.price >= float(min_price))
        if max_price not in (None, ''):
            query = query.filter(Product.price <= float(max_price))
        if filters.get('available_only'):
            query = query.filter(Product.inventory > 0)
        return query.order_by(Product.title).all()

    def get_product(self, product_id):
        return Product.query.get_or_404(product_id)

    def create_product(self, payload):
        product = Product(
            title=payload.get('title'),
            description=payload.get('description'),
            category_id=payload.get('category_id'),
            product_type=payload.get('product_type'),
            price=float(payload.get('price', 0)),
            inventory=int(payload.get('inventory', 0)),
            image_url=payload.get('image_url')
        )
        db.session.add(product)
        db.session.commit()
        return product

    def update_product(self, product_id, payload):
        product = Product.query.get_or_404(product_id)
        product.title = payload.get('title', product.title)
        product.description = payload.get('description', product.description)
        product.category_id = payload.get('category_id', product.category_id)
        product.product_type = payload.get('product_type', product.product_type)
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

    def get_cart(self, user_id):
        items = CartItem.query.filter_by(user_id=user_id).all()
        return [item.to_dict() for item in items]

    def add_cart_item(self, user_id, payload):
        product_id = payload.get('product_id')
        quantity = int(payload.get('quantity', 1))
        product = Product.query.get_or_404(product_id)

        cart_item = CartItem.query.filter_by(user_id=user_id, product_id=product_id).first()
        if cart_item:
            cart_item.quantity += quantity
        else:
            cart_item = CartItem(user_id=user_id, product_id=product_id, quantity=quantity)
            db.session.add(cart_item)

        db.session.commit()
        return cart_item

    def update_cart_item(self, user_id, item_id, payload):
        cart_item = CartItem.query.filter_by(id=item_id, user_id=user_id).first_or_404()
        cart_item.quantity = int(payload.get('quantity', cart_item.quantity))
        if cart_item.quantity <= 0:
            db.session.delete(cart_item)
        db.session.commit()
        return cart_item

    def remove_cart_item(self, user_id, item_id):
        cart_item = CartItem.query.filter_by(id=item_id, user_id=user_id).first_or_404()
        db.session.delete(cart_item)
        db.session.commit()
        return {'message': 'Cart item removed'}

    def get_orders(self, user_id):
        return Order.query.filter_by(user_id=user_id).order_by(Order.created_at.desc()).all()

    def checkout(self, user_id, payload):
        cart_items = CartItem.query.filter_by(user_id=user_id).all()
        if not cart_items:
            raise ValueError('Cart is empty')

        total = sum(item.product.price * item.quantity for item in cart_items)
        order = Order(
            user_id=user_id,
            total=total,
            status='paid',
            payment_method='online',
            payment_reference=f"ORDER-{user_id}-{datetime.utcnow().strftime('%Y%m%d%H%M%S')}"
        )
        db.session.add(order)
        db.session.flush()

        for item in cart_items:
            order_item = OrderItem(
                order_id=order.id,
                product_id=item.product_id,
                quantity=item.quantity,
                price=item.product.price,
                subtotal=item.product.price * item.quantity
            )
            db.session.add(order_item)
            item.product.inventory = max(item.product.inventory - item.quantity, 0)
            db.session.delete(item)

        db.session.commit()
        return order
