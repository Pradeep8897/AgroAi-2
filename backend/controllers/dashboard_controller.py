from services.dashboard_service import DashboardService


class DashboardController:
    def __init__(self):
        self.service = DashboardService()

    def get_overview(self, user_id=None):
        return self.service.get_overview(user_id=user_id)

    def get_charts(self):
        return self.service.get_charts()

    def get_notifications(self, user_id=None):
        return self.service.get_notifications(user_id=user_id)


    def get_quick_actions(self):
        return self.service.get_quick_actions()
