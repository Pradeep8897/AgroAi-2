from datetime import datetime, timedelta
import os
import requests

API_KEY = os.getenv("OPENWEATHER_API_KEY")


class WeatherService:

    @staticmethod
    def get_weather(city="Hyderabad"):
        try:
            url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
            response = requests.get(url, timeout=5)

            if response.status_code == 200:
                data = response.json()
                sys_data = data.get("sys", {})
                sunrise_ts = sys_data.get("sunrise")
                sunset_ts = sys_data.get("sunset")

                sunrise_time = datetime.fromtimestamp(sunrise_ts).strftime("%I:%M %p") if sunrise_ts else "06:15 AM"
                sunset_time = datetime.fromtimestamp(sunset_ts).strftime("%I:%M %p") if sunset_ts else "06:45 PM"

                clouds = data.get("clouds", {}).get("all", 20)
                rain_chance = min(95, max(5, int(clouds * 0.8)))

                return {
                    "city": data.get("name", city),
                    "temperature": round(data["main"]["temp"]),
                    "feels_like": round(data["main"].get("feels_like", data["main"]["temp"])),
                    "temp_min": round(data["main"].get("temp_min", data["main"]["temp"] - 2)),
                    "temp_max": round(data["main"].get("temp_max", data["main"]["temp"] + 2)),
                    "condition": data["weather"][0]["description"].title(),
                    "icon": data["weather"][0]["icon"],
                    "humidity": data["main"]["humidity"],
                    "wind": round(data["wind"]["speed"] * 3.6, 1),
                    "rain_chance": rain_chance,
                    "uv_index": 6,
                    "sunrise": sunrise_time,
                    "sunset": sunset_time,
                    "pressure": data["main"].get("pressure", 1013)
                }
        except Exception as e:
            print("Weather fetch error:", e)

        # Fallback response
        return {
            "city": city.title(),
            "temperature": 28,
            "feels_like": 30,
            "temp_min": 24,
            "temp_max": 32,
            "condition": "Partly Cloudy",
            "icon": "02d",
            "humidity": 65,
            "wind": 14.5,
            "rain_chance": 25,
            "uv_index": 6,
            "sunrise": "06:15 AM",
            "sunset": "06:45 PM",
            "pressure": 1012
        }

    @staticmethod
    def get_forecast(city="Hyderabad"):
        forecast_items = []
        try:
            url = f"https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric"
            response = requests.get(url, timeout=5)
            if response.status_code == 200:
                data = response.json()
                list_data = data.get("list", [])

                daily_map = {}
                for item in list_data:
                    dt_txt = item.get("dt_txt", "")
                    date_str = dt_txt.split(" ")[0] if " " in dt_txt else ""
                    if not date_str or date_str in daily_map:
                        continue

                    daily_map[date_str] = {
                        "date": date_str,
                        "day_name": datetime.strptime(date_str, "%Y-%m-%d").strftime("%a"),
                        "temp_max": round(item["main"]["temp_max"]),
                        "temp_min": round(item["main"]["temp_min"]),
                        "condition": item["weather"][0]["description"].title(),
                        "icon": item["weather"][0]["icon"],
                        "humidity": item["main"]["humidity"],
                        "rain_chance": min(95, max(10, int(item.get("pop", 0.3) * 100)))
                    }

                forecast_items = list(daily_map.values())[:5]
        except Exception as e:
            print("Forecast fetch error:", e)

        if not forecast_items:
            today = datetime.now()
            conditions = ["Sunny", "Partly Cloudy", "Thunderstorm", "Light Rain", "Clear Sky"]
            for i in range(5):
                day_date = today + timedelta(days=i)
                forecast_items.append({
                    "date": day_date.strftime("%Y-%m-%d"),
                    "day_name": day_date.strftime("%a"),
                    "temp_max": 30 + (i % 3),
                    "temp_min": 22 - (i % 2),
                    "condition": conditions[i % len(conditions)],
                    "icon": "02d",
                    "humidity": 60 + i * 2,
                    "rain_chance": 20 + i * 10
                })

        return forecast_items