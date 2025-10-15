"""API routes."""
from flask import Blueprint, request, jsonify
from app.models import Overlay, StreamSettings

api = Blueprint('api', __name__)

def init_routes(app, db):
    """Initialize all routes."""
    overlay_model = Overlay(db)
    stream_settings_model = StreamSettings(db)
    
    @api.route('/overlays', methods=['GET'])
    def get_overlays():
        """Get all overlays."""
        try:
            overlays = overlay_model.find_all()
            return jsonify({'success': True, 'data': overlays, 'count': len(overlays)}), 200
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)}), 500
    
    @api.route('/overlays/<overlay_id>', methods=['GET'])
    def get_overlay(overlay_id):
        """Get single overlay."""
        try:
            overlay = overlay_model.find_by_id(overlay_id)
            if not overlay:
                return jsonify({'success': False, 'error': 'Overlay not found'}), 404
            return jsonify({'success': True, 'data': overlay}), 200
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)}), 500
    
    @api.route('/overlays', methods=['POST'])
    def create_overlay():
        """Create new overlay."""
        try:
            data = request.get_json()
            if not data or not data.get('name'):
                return jsonify({'success': False, 'error': 'Name is required'}), 400
            if not data.get('type') or data['type'] not in ['text', 'image']:
                return jsonify({'success': False, 'error': 'Type must be "text" or "image"'}), 400
            if not data.get('content'):
                return jsonify({'success': False, 'error': 'Content is required'}), 400
            
            overlay = overlay_model.create(data)
            return jsonify({'success': True, 'data': overlay, 'message': 'Overlay created successfully'}), 201
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)}), 500
    
    @api.route('/overlays/<overlay_id>', methods=['PUT'])
    def update_overlay(overlay_id):
        """Update overlay."""
        try:
            data = request.get_json()
            if not data:
                return jsonify({'success': False, 'error': 'Request body required'}), 400
            
            existing = overlay_model.find_by_id(overlay_id)
            if not existing:
                return jsonify({'success': False, 'error': 'Overlay not found'}), 404
            
            success = overlay_model.update(overlay_id, data)
            if success:
                updated = overlay_model.find_by_id(overlay_id)
                return jsonify({'success': True, 'data': updated, 'message': 'Overlay updated successfully'}), 200
            return jsonify({'success': False, 'error': 'Update failed'}), 500
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)}), 500
    
    @api.route('/overlays/<overlay_id>', methods=['DELETE'])
    def delete_overlay(overlay_id):
        """Delete overlay."""
        try:
            success = overlay_model.delete(overlay_id)
            if success:
                return jsonify({'success': True, 'message': 'Overlay deleted successfully'}), 200
            return jsonify({'success': False, 'error': 'Overlay not found'}), 404
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)}), 500
    
    @api.route('/stream-settings', methods=['GET'])
    def get_stream_settings():
        """Get stream settings."""
        try:
            settings = stream_settings_model.get_settings()
            return jsonify({'success': True, 'data': settings}), 200
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)}), 500
    
    @api.route('/stream-settings', methods=['PUT'])
    def update_stream_settings():
        """Update stream settings."""
        try:
            data = request.get_json()
            if not data:
                return jsonify({'success': False, 'error': 'Request body required'}), 400
            settings = stream_settings_model.update_settings(data)
            return jsonify({'success': True, 'data': settings, 'message': 'Settings updated successfully'}), 200
        except Exception as e:
            return jsonify({'success': False, 'error': str(e)}), 500
    
    @api.route('/health', methods=['GET'])
    def health_check():
        """Health check."""
        return jsonify({'success': True, 'message': 'API is running', 'version': '1.0.0'}), 200
    
    app.register_blueprint(api, url_prefix='/api')