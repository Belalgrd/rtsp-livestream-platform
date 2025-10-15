"""Database models."""
from datetime import datetime
from bson import ObjectId
from typing import Dict, List, Optional

class Overlay:
    """Overlay model for video overlays."""
    
    def __init__(self, db):
        self.collection = db.overlays
    
    def create(self, data: Dict) -> Dict:
        """Create new overlay."""
        overlay = {
            'name': data.get('name'),
            'type': data.get('type', 'text'),
            'content': data.get('content'),
            'position': data.get('position', {'x': 50, 'y': 50}),
            'size': data.get('size', {'width': 200, 'height': 100}),
            'style': data.get('style', {
                'color': '#ffffff',
                'fontSize': '24px',
                'fontWeight': 'bold',
                'backgroundColor': 'rgba(0, 0, 0, 0.7)',
                'padding': '10px',
                'borderRadius': '8px'
            }),
            'visible': data.get('visible', True),
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = self.collection.insert_one(overlay)
        overlay['_id'] = str(result.inserted_id)
        overlay['created_at'] = overlay['created_at'].isoformat()
        overlay['updated_at'] = overlay['updated_at'].isoformat()
        return overlay
    
    def find_all(self) -> List[Dict]:
        """Get all overlays."""
        overlays = list(self.collection.find().sort('created_at', -1))
        for overlay in overlays:
            overlay['_id'] = str(overlay['_id'])
            overlay['created_at'] = overlay['created_at'].isoformat()
            overlay['updated_at'] = overlay['updated_at'].isoformat()
        return overlays
    
    def find_by_id(self, overlay_id: str) -> Optional[Dict]:
        """Get overlay by ID."""
        try:
            overlay = self.collection.find_one({'_id': ObjectId(overlay_id)})
            if overlay:
                overlay['_id'] = str(overlay['_id'])
                overlay['created_at'] = overlay['created_at'].isoformat()
                overlay['updated_at'] = overlay['updated_at'].isoformat()
            return overlay
        except:
            return None
    
    def update(self, overlay_id: str, data: Dict) -> bool:
        """Update overlay."""
        try:
            update_data = {'updated_at': datetime.utcnow()}
            allowed_fields = ['name', 'type', 'content', 'position', 'size', 'style', 'visible']
            for field in allowed_fields:
                if field in data:
                    update_data[field] = data[field]
            
            result = self.collection.update_one(
                {'_id': ObjectId(overlay_id)},
                {'$set': update_data}
            )
            return result.modified_count > 0
        except:
            return False
    
    def delete(self, overlay_id: str) -> bool:
        """Delete overlay."""
        try:
            result = self.collection.delete_one({'_id': ObjectId(overlay_id)})
            return result.deleted_count > 0
        except:
            return False


class StreamSettings:
    """Stream settings model."""
    
    def __init__(self, db):
        self.collection = db.stream_settings
    
    def get_settings(self) -> Dict:
        """Get stream settings."""
        settings = self.collection.find_one()
        
        if not settings:
            settings = {
                'rtsp_url': '',
                'volume': 50,
                'autoplay': False,
                'created_at': datetime.utcnow(),
                'updated_at': datetime.utcnow()
            }
            result = self.collection.insert_one(settings)
            settings['_id'] = result.inserted_id
        
        settings['_id'] = str(settings['_id'])
        settings['created_at'] = settings['created_at'].isoformat()
        settings['updated_at'] = settings['updated_at'].isoformat()
        return settings
    
    def update_settings(self, data: Dict) -> Dict:
        """Update stream settings."""
        settings = self.get_settings()
        update_data = {'updated_at': datetime.utcnow()}
        
        if 'rtsp_url' in data:
            update_data['rtsp_url'] = data['rtsp_url']
        if 'volume' in data:
            update_data['volume'] = data['volume']
        if 'autoplay' in data:
            update_data['autoplay'] = data['autoplay']
        
        self.collection.update_one(
            {'_id': ObjectId(settings['_id'])},
            {'$set': update_data}
        )
        
        return self.get_settings()