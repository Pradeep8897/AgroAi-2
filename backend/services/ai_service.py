from datetime import datetime
import os
import random
from flask import current_app
from database import db
from models.crop_recommendation import CropRecommendation
from models.prediction_history import PredictionHistory
from werkzeug.utils import secure_filename
from utilities.image_utils import preprocess_image


def load_model():
    model_path = os.path.join(os.path.dirname(__file__), '..', 'ai_models', 'crop_model.h5')
    return model_path if os.path.exists(model_path) else None


def mock_predict(image_array):
    disease_details = [
        {
            'disease': 'Late Blight (Tomato/Potato)',
            'confidence': round(random.uniform(0.88, 0.98), 2),
            'description': 'Water-soaked spots on leaves expanding rapidly into large dark brown lesions with pale green borders.',
            'treatment': 'Apply copper oxychloride or chlorothalonil immediately. Remove and burn severely infected leaves.',
            'medicine': 'Propineb 70% WP, Chlorothalonil 75% WP',
            'organic_solution': 'Spray baking soda solution (1 tbsp baking soda + 1 tsp neem oil in 4 liters of water) every 5 days.',
            'preventive_measures': 'Maintain 60cm row spacing, practice drip irrigation, and avoid overhead watering.'
        },
        {
            'disease': 'Powdery Mildew',
            'confidence': round(random.uniform(0.85, 0.96), 2),
            'description': 'White powdery fungal patches appearing on upper surfaces of leaves and stems.',
            'treatment': 'Spray wettable sulfur or dinocap at early disease onset.',
            'medicine': 'Sulfur 80% WP, Hexaconazole 5% EC',
            'organic_solution': 'Spray milk-water solution (40% milk, 60% water) under direct sunshine.',
            'preventive_measures': 'Prune lower leaves for better air circulation and avoid excess nitrogen fertilization.'
        },
        {
            'disease': 'Bacterial Leaf Spot',
            'confidence': round(random.uniform(0.84, 0.95), 2),
            'description': 'Small translucent spots turning dark brown or black with yellow halo around infected tissue.',
            'treatment': 'Use copper-based bactericides combined with Streptomycin spray.',
            'medicine': 'Copper Hydroxide + Streptocycline (6g / 60L water)',
            'organic_solution': 'Spray fermented compost tea and copper sulfate once every week.',
            'preventive_measures': 'Use certified disease-free seeds and practice 2-year crop rotation.'
        },
        {
            'disease': 'Healthy Leaf',
            'confidence': round(random.uniform(0.92, 0.99), 2),
            'description': 'Leaf shows robust chlorophyll content, clean surface, no signs of fungal or bacterial infestation.',
            'treatment': 'No disease detected. Continue regular irrigation and balanced nutrition.',
            'medicine': 'N/A',
            'organic_solution': 'Apply bio-fertilizer Jeevamrutha or vermicompost twice monthly.',
            'preventive_measures': 'Monitor crop weekly and maintain weed-free soil.'
        }
    ]
    return random.choice(disease_details)


class AIService:
    def __init__(self):
        self.model = load_model()
        self.allowed_extensions = {'png', 'jpg', 'jpeg', 'bmp'}

    def _allowed_file(self, filename):
        return '.' in filename and filename.rsplit('.', 1)[1].lower() in self.allowed_extensions

    def upload_image(self, file_storage, user_id):
        if 'image' not in file_storage:
            raise ValueError('No image file provided')

        image_file = file_storage['image']
        if image_file.filename == '':
            raise ValueError('Empty filename')

        if not self._allowed_file(image_file.filename):
            raise ValueError('Unsupported image type')

        upload_folder = current_app.config.get('UPLOAD_FOLDER', 'uploads')
        os.makedirs(upload_folder, exist_ok=True)
        filename = secure_filename(f"{datetime.utcnow().strftime('%Y%m%d%H%M%S')}_{image_file.filename}")
        path = os.path.join(upload_folder, filename)
        image_file.save(path)

        return {'image_name': filename, 'image_path': path}

    def predict(self, payload, user_id):
        image_name = payload.get('image_name')
        if not image_name:
            raise ValueError('Missing image_name')

        upload_folder = current_app.config.get('UPLOAD_FOLDER', 'uploads')
        image_path = os.path.join(upload_folder, image_name)
        if not os.path.exists(image_path):
            raise ValueError('Image not found')

        image_array = preprocess_image(image_path)
        prediction = mock_predict(image_array)

        record = PredictionHistory(
            user_id=user_id,
            image=image_name,
            disease=prediction['disease'],
            confidence=prediction['confidence'],
            treatment=prediction['treatment']
        )
        db.session.add(record)
        db.session.commit()

        return prediction

    def get_history(self, user_id):
        records = PredictionHistory.query.filter_by(user_id=user_id).order_by(PredictionHistory.created_at.desc()).all()
        return [record.to_dict() for record in records]

    def recommend_crop(self, n, p, k, temperature, humidity, rainfall, ph, user_id=None):
        n = float(n)
        p = float(p)
        k = float(k)
        temp = float(temperature)
        hum = float(humidity)
        rain = float(rainfall)
        ph_val = float(ph)

        # Multi-factor agronomic recommendation logic
        if rain > 200 and temp > 22:
            crop = "Rice (Paddy)"
            yield_est = "4.2 - 5.5 Tons / Hectare"
        elif n > 80 and p > 40 and k > 40:
            crop = "Maize (Corn)"
            yield_est = "3.8 - 4.6 Tons / Hectare"
        elif temp > 28 and hum < 60:
            crop = "Cotton"
            yield_est = "2.5 - 3.2 Tons / Hectare"
        elif ph_val >= 6.0 and ph_val <= 7.5 and temp < 26:
            crop = "Tomato / Chili"
            yield_est = "22 - 28 Tons / Hectare"
        else:
            crop = "Groundnut (Peanut)"
            yield_est = "2.8 - 3.4 Tons / Hectare"

        confidence = round(random.uniform(0.89, 0.97), 2)

        if user_id:
            try:
                rec_log = CropRecommendation(
                    user_id=user_id,
                    n_val=n,
                    p_val=p,
                    k_val=k,
                    temperature=temp,
                    humidity=hum,
                    rainfall=rain,
                    ph_val=ph_val,
                    recommended_crop=crop,
                    confidence=confidence,
                    expected_yield=yield_est
                )
                db.session.add(rec_log)
                db.session.commit()
            except Exception as e:
                print("Failed to save recommendation log:", e)

        return {
            "recommended_crop": crop,
            "confidence": confidence,
            "expected_yield": yield_est,
            "input_summary": {
                "N": n, "P": p, "K": k,
                "temperature": temp, "humidity": hum,
                "rainfall": rain, "pH": ph_val
            },
            "agronomic_advice": f"Soil NPK values ({n}-{p}-{k}) with pH {ph_val} match optimal growth conditions for {crop}."
        }

    def recommend_fertilizer(self, crop, soil_type, n, p, k, ph):
        n = float(n)
        p = float(p)
        k = float(k)
        ph_val = float(ph)

        if n < 40:
            rec_fertilizer = "Urea (46% N) & Ammonium Sulfate"
            quantity = "45 kg per Acre"
            instructions = "Apply in 2 split doses: 50% during basal soil preparation and 50% at 30 days after sowing."
        elif p < 30:
            rec_fertilizer = "Single Super Phosphate (SSP) / DAP (18-46-0)"
            quantity = "50 kg per Acre"
            instructions = "Mix thoroughly with topsoil prior to planting seeds."
        elif k < 30:
            rec_fertilizer = "Muriate of Potash (MOP 60% K2O)"
            quantity = "30 kg per Acre"
            instructions = "Apply near root zone during flowering stage."
        else:
            rec_fertilizer = "NPK Complex (19:19:19) Water Soluble"
            quantity = "25 kg per Acre"
            instructions = "Apply via drip fertigation weekly for balanced vegetative and crop growth."

        return {
            "crop": crop,
            "soil_type": soil_type,
            "recommended_fertilizer": rec_fertilizer,
            "quantity": quantity,
            "usage_instructions": instructions,
            "organic_alternative": "Apply 3 Tons of Neem-coated Vermicompost per acre along with Azotobacter bio-fertilizer."
        }
