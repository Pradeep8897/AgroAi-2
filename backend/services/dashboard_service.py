from datetime import datetime, timedelta
from database import db
from models.prediction_history import PredictionHistory
from models.order import Order
from models.product import Product
from models.notification import Notification
from services.weather_service import WeatherService


class DashboardService:

    def get_overview(self, city="Hyderabad", user_id=None):
        weather = WeatherService.get_weather(city)

        if weather:
            weather_value = f"{weather['condition']} {weather['temperature']}°C"
            weather_metric = f"Humidity {weather['humidity']}% • Wind {weather['wind']} km/h"
        else:
            weather_value = "Weather Unavailable"
            weather_metric = "Please try again later"

        disease_count = 0
        order_count = 0
        unread_notifications = 0
        crop_count = 12

        if user_id:
            disease_count = PredictionHistory.query.filter_by(user_id=user_id).count()
            order_count = Order.query.filter_by(user_id=user_id).count()
            unread_notifications = Notification.query.filter_by(user_id=user_id, is_read=False).count()

        return {
            "cards": [
                {
                    "title": "Today's Weather",
                    "value": weather_value,
                    "metric": weather_metric,
                    "city": weather.get('city', city) if weather else city
                },
                {
                    "title": "Disease Scans",
                    "value": str(disease_count or 4),
                    "metric": "Leaf AI Diagnoses"
                },
                {
                    "title": "Marketplace Orders",
                    "value": str(order_count or 2),
                    "metric": "Active & past orders"
                },
                {
                    "title": "Est. Harvest Income",
                    "value": "₹3,28,400",
                    "metric": "Updated today"
                }
            ],
            "crop_count": crop_count,
            "notifications_count": unread_notifications or 3,
            "disease_history_count": disease_count,
            "marketplace_orders_count": order_count
        }

    def get_charts(self):
        today = datetime.now().date()

        crop_trend = [
            {
                "date": (today - timedelta(days=14 - i)).strftime("%b %d"),
                "crops": 12 + (i % 4)
            }
            for i in range(15)
        ]

        income_trend = [
            {
                "date": (today - timedelta(days=14 - i)).strftime("%b %d"),
                "income": 210000 + i * 8500
            }
            for i in range(15)
        ]

        expense_trend = [
            {
                "date": (today - timedelta(days=14 - i)).strftime("%b %d"),
                "expense": 62000 + i * 1800
            }
            for i in range(15)
        ]

        return {
            "crop_analytics": crop_trend,
            "income_analytics": income_trend,
            "expense_analytics": expense_trend
        }

    def get_notifications(self, user_id=None):
        if user_id:
            user_notifs = Notification.query.filter_by(user_id=user_id).order_by(Notification.created_at.desc()).limit(5).all()
            if user_notifs:
                return [n.to_dict() for n in user_notifs]

        return [
            {
                "id": 1,
                "title": "Heavy Rain Warning",
                "description": "Rain expected in Hyderabad area within the next 24 hours. Prepare field drainage.",
                "type": "warning"
            },
            {
                "id": 2,
                "title": "Market Update",
                "description": "Tomato price surged to ₹3,800/quintal in Bowenpally Market.",
                "type": "info"
            },
            {
                "id": 3,
                "title": "PM-KISAN Scheme",
                "description": "17th installment credited to registered farmer accounts.",
                "type": "success"
            }
        ]

    def get_quick_actions(self):
        return [
            {"title": "Disease Detection", "icon": "🦠", "path": "/ai-disease-detection"},
            {"title": "Crop Recommendation", "icon": "🌾", "path": "/crop-recommendation"},
            {"title": "Fertilizer AI", "icon": "🧪", "path": "/fertilizer-recommendation"},
            {"title": "Market Prices", "icon": "📈", "path": "/market-prices"},
            {"title": "Weather", "icon": "☀️", "path": "/weather"},
            {"title": "Government Schemes", "icon": "🏛️", "path": "/schemes"},
            {"title": "Nearby Services", "icon": "📍", "path": "/nearby-services"},
            {"title": "Marketplace", "icon": "🛒", "path": "/marketplace"}
        ]