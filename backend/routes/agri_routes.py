from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from services.agri_service import AgriService
from services.weather_service import WeatherService

agri_bp = Blueprint('agri', __name__)




@agri_bp.route('/weather', methods=['GET'])
@jwt_required()
def get_weather():
    city = request.args.get('city', 'Hyderabad')
    weather = WeatherService.get_weather(city)
    return jsonify({'weather': weather})


@agri_bp.route('/weather-forecast', methods=['GET'])
@jwt_required()
def get_weather_forecast():
    city = request.args.get('city', 'Hyderabad')
    forecast = WeatherService.get_forecast(city)
    return jsonify({'forecast': forecast})


@agri_bp.route('/market-prices', methods=['GET'])
@jwt_required()
def get_market_prices():
    state = request.args.get('state')
    district = request.args.get('district')
    crop = request.args.get('crop')
    prices = AgriService.get_market_prices(state, district, crop)
    return jsonify({'market_prices': prices})


@agri_bp.route('/price-forecast', methods=['GET'])
@jwt_required()
def get_price_forecast():
    crop = request.args.get('crop', 'Tomato')
    current_price = request.args.get('current_price', 3800)
    forecast = AgriService.predict_prices(crop, current_price)
    return jsonify({'price_forecast': forecast})


@agri_bp.route('/schemes', methods=['GET'])
@jwt_required()
def get_schemes():
    search = request.args.get('search')
    category = request.args.get('category')
    schemes = AgriService.get_government_schemes(search, category)
    return jsonify({'schemes': schemes})


@agri_bp.route('/news', methods=['GET'])
@jwt_required()
def get_news():
    news = AgriService.get_agri_news()
    return jsonify({'news': news})


@agri_bp.route('/nearby-places', methods=['GET'])
@jwt_required()
def get_nearby_places():
    place_type = request.args.get('type', 'fertilizer')
    places = AgriService.get_nearby_places(place_type)
    return jsonify({'places': places})
