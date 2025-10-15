"""Flask application factory."""
from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from app.config import Config
from app.routes import init_routes

def create_app():
    """Create Flask app."""
    app = Flask(__name__)
    app.config.from_object(Config)
    
    CORS(app, resources={r"/api/*": {"origins": "*", "methods": ["GET", "POST", "PUT", "DELETE"], "allow_headers": ["Content-Type"]}})
    
    try:
        client = MongoClient(app.config['MONGO_URI'], serverSelectionTimeoutMS=5000)
        client.server_info()
        db = client[app.config['MONGO_DB_NAME']]
        print(f"✅ Connected to MongoDB Atlas: {app.config['MONGO_DB_NAME']}")
    except Exception as e:
        print(f"❌ MongoDB Atlas connection failed: {e}")
        print("💡 Check your MONGO_URI in .env file")
        raise
    
    init_routes(app, db)
    
    @app.route('/')
    def index():
        return {
            'name': 'RTSP Livestream API',
            'version': '1.0.0',
            'status': 'running',
            'database': 'MongoDB Atlas',
            'endpoints': {
                'overlays': '/api/overlays',
                'stream_settings': '/api/stream-settings',
                'health': '/api/health'
            }
        }
    
    return app