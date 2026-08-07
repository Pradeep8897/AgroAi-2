from services.auth_service import AuthService


class AuthController:
    def __init__(self):
        self.auth_service = AuthService()

    def register(self, payload):
        return self.auth_service.register(payload)

    def login(self, email, password):
        return self.auth_service.login(email, password)

    def guest_login(self):
        return self.auth_service.guest_login()

    def logout(self, jti):
        return self.auth_service.logout(jti)

    def forgot_password(self, email):
        return self.auth_service.forgot_password(email)

    def verify_otp(self, email, code):
        return self.auth_service.verify_otp(email, code)

    def reset_password(self, email, code, password):
        return self.auth_service.reset_password(email, code, password)

    def google_login(self, token):
        return self.auth_service.google_login(token)

    def get_profile(self, user_id):
        user = self.auth_service.user_service.get_by_id(user_id)
        return user.to_dict() if user else None

    def update_profile(self, user_id, payload):
        return self.auth_service.user_service.update_user(user_id, payload)

    def change_password(self, user_id, current_password, new_password):
        return self.auth_service.user_service.change_password(user_id, current_password, new_password)

