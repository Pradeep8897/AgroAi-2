from services.ai_service import AIService


class AIController:
    def __init__(self):
        self.ai_service = AIService()

    def run_inference(self, payload, user_id):
        return self.ai_service.predict(payload, user_id)

    def upload_image(self, files, user_id):
        return self.ai_service.upload_image(files, user_id)

    def predict(self, payload, user_id):
        return self.ai_service.predict(payload, user_id)

    def get_history(self, user_id):
        return self.ai_service.get_history(user_id)

    def recommend_crop(self, payload, user_id):
        return self.ai_service.recommend_crop(
            n=payload.get('n', 50),
            p=payload.get('p', 50),
            k=payload.get('k', 50),
            temperature=payload.get('temperature', 25),
            humidity=payload.get('humidity', 65),
            rainfall=payload.get('rainfall', 120),
            ph=payload.get('ph', 6.5),
            user_id=user_id
        )

    def recommend_fertilizer(self, payload):
        return self.ai_service.recommend_fertilizer(
            crop=payload.get('crop', 'Tomato'),
            soil_type=payload.get('soil_type', 'Red Clay Loam'),
            n=payload.get('n', 40),
            p=payload.get('p', 30),
            k=payload.get('k', 30),
            ph=payload.get('ph', 6.5)
        )

