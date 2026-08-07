from database import db
from models.device import Device
from datetime import datetime


class DeviceService:
    def get_all_devices(self):
        return Device.query.order_by(Device.id.desc()).all()

    def create_device(self, payload):
        device = Device(
            name=payload.get('name'),
            location=payload.get('location'),
            status=payload.get('status', 'offline'),
            last_seen=payload.get('last_seen'),
            owner_id=payload.get('owner_id')
        )

        if payload.get('last_seen'):
            device.last_seen = datetime.fromisoformat(payload['last_seen'])

        db.session.add(device)
        db.session.commit()
        return device
