"""Application configuration."""
import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Application configuration class."""
    MONGO_URI = os.getenv('MONGO_URI')
    MONGO_DB_NAME = os.getenv('MONGO_DB_NAME', 'rtsp_livestream')
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key')
    DEBUG = os.getenv('DEBUG', 'False').lower() == 'true'
    PORT = int(os.getenv('PORT', 5000))
    
    @staticmethod
    def validate():
        """Validate required configuration."""
        if not Config.MONGO_URI:
            raise ValueError("❌ MONGO_URI not found in .env file")
        if Config.MONGO_URI == 'REPLACE_THIS_WITH_YOUR_MONGODB_ATLAS_URI':
            raise ValueError("❌ Please update MONGO_URI in .env file with your MongoDB Atlas connection string")
        if 'YOUR_PASSWORD' in Config.MONGO_URI:
            raise ValueError("❌ Please replace YOUR_PASSWORD in .env with actual password")