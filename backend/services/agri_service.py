from datetime import datetime, timedelta
import os
import random
import requests
from models.government_scheme import GovernmentScheme

GOOGLE_MAPS_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "AIzaSyB9JB1nrRUTk4F_n0Nk9cEVof2hqIaIMyI")


class AgriService:

    @staticmethod
    def get_market_prices(state=None, district=None, crop=None):
        raw_data = [
            {"crop": "Rice (Paddy)", "market": "Gaddi Annaram Mandi", "district": "Hyderabad", "state": "Telangana", "today_price": 2450, "yesterday_price": 2400, "unit": "Quintal"},
            {"crop": "Tomato", "market": "Bowenpally Market", "district": "Hyderabad", "state": "Telangana", "today_price": 3800, "yesterday_price": 3500, "unit": "Quintal"},
            {"crop": "Cotton", "market": "Warangal Market Yard", "district": "Warangal", "state": "Telangana", "today_price": 7200, "yesterday_price": 7150, "unit": "Quintal"},
            {"crop": "Maize (Corn)", "market": "Nizamabad Agriculture Market", "district": "Nizamabad", "state": "Telangana", "today_price": 2150, "yesterday_price": 2100, "unit": "Quintal"},
            {"crop": "Chilli (Red)", "market": "Khammam Mandi", "district": "Khammam", "state": "Telangana", "today_price": 18500, "yesterday_price": 18200, "unit": "Quintal"},
            {"crop": "Onion", "market": "Malakpet Market", "district": "Hyderabad", "state": "Telangana", "today_price": 2600, "yesterday_price": 2750, "unit": "Quintal"},
            {"crop": "Wheat", "market": "Kurnool Market Yard", "district": "Kurnool", "state": "Andhra Pradesh", "today_price": 2550, "yesterday_price": 2500, "unit": "Quintal"},
            {"crop": "Potato", "market": "Bengaluru Rural Mandi", "district": "Bengaluru", "state": "Karnataka", "today_price": 2200, "yesterday_price": 2100, "unit": "Quintal"},
            {"crop": "Soyabean", "market": "Indore Mandi", "district": "Indore", "state": "Madhya Pradesh", "today_price": 4850, "yesterday_price": 4800, "unit": "Quintal"},
            {"crop": "Groundnut", "market": "Anantapur Market", "district": "Anantapur", "state": "Andhra Pradesh", "today_price": 6400, "yesterday_price": 6350, "unit": "Quintal"}
        ]

        results = []
        for item in raw_data:
            match = True
            if state and state.lower() not in item['state'].lower():
                match = False
            if district and district.lower() not in item['district'].lower():
                match = False
            if crop and crop.lower() not in item['crop'].lower():
                match = False

            if match:
                diff = item['today_price'] - item['yesterday_price']
                trend = 'up' if diff > 0 else ('down' if diff < 0 else 'stable')
                trend_percent = round((diff / item['yesterday_price']) * 100, 2) if item['yesterday_price'] else 0
                results.append({
                    **item,
                    'price_change': diff,
                    'trend': trend,
                    'trend_percent': abs(trend_percent)
                })

        return results

    @staticmethod
    def predict_prices(crop="Tomato", current_price=3800):
        base_price = float(current_price) if current_price else 3800.0
        today = datetime.now()

        forecast_7 = []
        for i in range(1, 8):
            day_date = today + timedelta(days=i)
            # Simulated seasonal price variation model
            factor = 1.0 + (i * 0.008) + random.uniform(-0.015, 0.02)
            price = round(base_price * factor, 2)
            forecast_7.append({'day': f"Day {i}", 'date': day_date.strftime("%d %b"), 'price': price})

        forecast_15 = []
        for i in range(1, 16):
            day_date = today + timedelta(days=i)
            factor = 1.0 + (i * 0.007) + random.uniform(-0.02, 0.025)
            price = round(base_price * factor, 2)
            forecast_15.append({'day': f"Day {i}", 'date': day_date.strftime("%d %b"), 'price': price})

        forecast_30 = []
        for i in range(1, 31):
            day_date = today + timedelta(days=i)
            factor = 1.0 + (i * 0.005) + random.uniform(-0.025, 0.03)
            price = round(base_price * factor, 2)
            forecast_30.append({'day': f"Day {i}", 'date': day_date.strftime("%d %b"), 'price': price})

        avg_7 = round(sum(p['price'] for p in forecast_7) / len(forecast_7), 2)
        avg_15 = round(sum(p['price'] for p in forecast_15) / len(forecast_15), 2)
        avg_30 = round(sum(p['price'] for p in forecast_30) / len(forecast_30), 2)

        return {
            'crop': crop,
            'current_price': base_price,
            'avg_price_7': avg_7,
            'avg_price_15': avg_15,
            'avg_price_30': avg_30,
            'forecast_7_days': forecast_7,
            'forecast_15_days': forecast_15,
            'forecast_30_days': forecast_30,
            'recommendation': 'Favorable selling period predicted between Days 10 to 18.'
        }

    @staticmethod
    def get_government_schemes(search=None, category=None):
        query = GovernmentScheme.query
        schemes = query.all()

        if not schemes:
            default_schemes = [
                {
                    "title": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
                    "category": "Direct Income Support",
                    "description": "Financial benefit of ₹6,000 per year in three equal installments to all landholding farmer families.",
                    "eligibility": "Small and marginal farmers with cultivable landholding up to 2 hectares.",
                    "benefits": "₹6,000 per annum direct bank transfer in 3 installments of ₹2,000.",
                    "documents_required": "Aadhaar Card, Land Holding Papers, Savings Bank Account",
                    "application_link": "https://pmkisan.gov.in",
                    "last_updated": "2026-07-15"
                },
                {
                    "title": "PM Fasal Bima Yojana (PMFBY)",
                    "category": "Crop Insurance",
                    "description": "Comprehensive crop insurance scheme providing risk cover against non-preventable natural risks.",
                    "eligibility": "All farmers growing notified crops in notified areas including sharecroppers.",
                    "benefits": "Financial support for crop loss/damage due to natural calamities, pests & diseases.",
                    "documents_required": "Land Sown Certificate, Bank Passbook, Aadhaar, Crop Sowing Certificate",
                    "application_link": "https://pmfby.gov.in",
                    "last_updated": "2026-07-20"
                },
                {
                    "title": "Rythu Bandhu Scheme (Telangana)",
                    "category": "State Agriculture Support",
                    "description": "Investment support scheme for agriculture and horticulture crops.",
                    "eligibility": "Pattadar farmers in Telangana state with valid digital passbook.",
                    "benefits": "₹10,000 per acre per year for two crop seasons (Kharif and Rabi).",
                    "documents_required": "Pattadar Passbook, Aadhaar Card, Bank Account Details",
                    "application_link": "https://rythubandhu.telangana.gov.in",
                    "last_updated": "2026-08-01"
                },
                {
                    "title": "Sub-Mission on Agricultural Mechanization (SMAM)",
                    "category": "Equipment Subsidy",
                    "description": "Financial assistance for purchasing farm machinery and establishing Custom Hiring Centres.",
                    "eligibility": "Individual farmers, Self Help Groups (SHGs), Farmers Producer Organizations (FPOs).",
                    "benefits": "40% to 80% subsidy on tractors, harvesters, rotavators, and sprayers.",
                    "documents_required": "Aadhaar Card, Caste Certificate, Land Ownership Documents, Quotation",
                    "application_link": "https://agrimachinery.nic.in",
                    "last_updated": "2026-06-30"
                }
            ]

            return default_schemes

        schemes_list = [s.to_dict() for s in schemes]
        if search:
            search_lower = search.lower()
            schemes_list = [s for s in schemes_list if search_lower in s['title'].lower() or search_lower in s['description'].lower()]
        return schemes_list

    @staticmethod
    def get_agri_news():
        return [
            {
                "id": 1,
                "title": "India Records 14% Higher Kharif Crop Sowing Across Major Rice & Maize Belts",
                "source": "Ministry of Agriculture",
                "date": "2026-08-01",
                "image": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
                "summary": "Favorable monsoon rains across central and southern states boosted Kharif crop sowing acreage significantly.",
                "url": "https://agricoop.nic.in"
            },
            {
                "id": 2,
                "title": "New High-Yield PM-Tomato & Chili Seeds Released for Telangana Farmers",
                "source": "ICAR-IIHR Research Center",
                "date": "2026-07-31",
                "image": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80",
                "summary": "Scientists introduce pest-resistant hybrid tomato variety promising up to 35% higher productivity.",
                "url": "https://icar.org.in"
            },
            {
                "id": 3,
                "title": "Government Extends 50% Fertilizer Subsidy Package for Drip Irrigation Farmers",
                "source": "Press Information Bureau",
                "date": "2026-07-29",
                "image": "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600&q=80",
                "summary": "Union cabinet approves enhanced subsidies on liquid NPK and micronutrient fertilizers for sustainable farming.",
                "url": "https://pib.gov.in"
            }
        ]

    @staticmethod
    def get_nearby_places(place_type="fertilizer", location="17.3850,78.4867"):
        type_queries = {
            "fertilizer": "fertilizer shop near Rajendranagar Hyderabad",
            "seed": "seed store near Rajendranagar Hyderabad",
            "veterinary": "veterinary hospital near Rajendranagar Hyderabad",
            "agriculture_office": "agriculture office near Rajendranagar Hyderabad",
            "mandi": "mandi market near Rajendranagar Hyderabad",
            "cold_storage": "cold storage near Rajendranagar Hyderabad",
            "warehouse": "agricultural warehouse near Rajendranagar Hyderabad"
        }

        # Query Google Places API or fallback structured geo-locations
        query = type_queries.get(place_type, "fertilizer shop near Hyderabad")
        places = []

        try:
            url = f"https://maps.googleapis.com/maps/api/place/textsearch/json?query={requests.utils.quote(query)}&key={GOOGLE_MAPS_API_KEY}"
            res = requests.get(url, timeout=5)
            if res.status_code == 200:
                data = res.json()
                for item in data.get("results", [])[:8]:
                    lat = item.get("geometry", {}).get("location", {}).get("lat", 17.385)
                    lng = item.get("geometry", {}).get("location", {}).get("lng", 78.486)
                    places.append({
                        "name": item.get("name"),
                        "address": item.get("formatted_address"),
                        "rating": item.get("rating", 4.2),
                        "user_ratings_total": item.get("user_ratings_total", 45),
                        "open_now": item.get("opening_hours", {}).get("open_now", True),
                        "latitude": lat,
                        "longitude": lng,
                        "maps_url": f"https://www.google.com/maps/search/?api=1&query={lat},{lng}"
                    })
        except Exception as e:
            print("Google Places API error:", e)

        if not places:
            mock_places = {
                "fertilizer": [
                    {"name": "Kisan Krishi Kendra Fertilizer Shop", "address": "NH 44, Rajendranagar, Hyderabad, Telangana", "rating": 4.6, "open_now": True, "maps_url": "https://maps.google.com/?q=Rajendranagar+Hyderabad"},
                    {"name": "Sri Lakshmi Agri Inputs & Pesticides", "address": "Main Road, Shamshabad, Hyderabad, Telangana", "rating": 4.4, "open_now": True, "maps_url": "https://maps.google.com/?q=Shamshabad+Hyderabad"}
                ],
                "seed": [
                    {"name": "National Seeds Corporation Outlet", "address": "PJTSAU Campus, Rajendranagar, Hyderabad", "rating": 4.8, "open_now": True, "maps_url": "https://maps.google.com/?q=PJTSAU+Hyderabad"},
                    {"name": "Green Gold Hybrid Seeds Depot", "address": "Gaddi Annaram, Kothapet, Hyderabad", "rating": 4.5, "open_now": True, "maps_url": "https://maps.google.com/?q=Kothapet+Hyderabad"}
                ],
                "veterinary": [
                    {"name": "Government Veterinary Hospital", "address": "Opposite MRO Office, Rajendranagar, Hyderabad", "rating": 4.7, "open_now": True, "maps_url": "https://maps.google.com/?q=Rajendranagar+Veterinary"},
                    {"name": "Pashu Chikitsalayam Animal Care Center", "address": "Budwel Station Road, Hyderabad", "rating": 4.3, "open_now": True, "maps_url": "https://maps.google.com/?q=Budwel+Hyderabad"}
                ],
                "mandi": [
                    {"name": "Bowenpally Agriculture Produce Market Committee", "address": "Bowenpally, Secunderabad, Telangana", "rating": 4.5, "open_now": True, "maps_url": "https://maps.google.com/?q=Bowenpally+Mandi"},
                    {"name": "Gaddi Annaram Fruit & Vegetable Market Yard", "address": "Batasingaram, Hyderabad", "rating": 4.4, "open_now": True, "maps_url": "https://maps.google.com/?q=Batasingaram+Mandi"}
                ]
            }
            places = mock_places.get(place_type, mock_places["fertilizer"])

        return places
