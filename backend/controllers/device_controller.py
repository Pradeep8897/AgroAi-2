from services.device_service import DeviceService


class DeviceController:
    def __init__(self):
        self.device_service = DeviceService()

    def list_devices(self):
        return [device.to_dict() for device in self.device_service.get_all_devices()]

    def create_device(self, payload):
        device = self.device_service.create_device(payload)
        return device.to_dict()
