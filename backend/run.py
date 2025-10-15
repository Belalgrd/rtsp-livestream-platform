"""Run the application."""
from app import create_app
from app.config import Config

try:
    Config.validate()
except ValueError as e:
    print(f"\n{e}\n")
    exit(1)

app = create_app()

if __name__ == '__main__':
    print(f"""
    ╔════════════════════════════════════╗
    ║  🎥 RTSP Livestream API            ║
    ║  📊 Database: MongoDB Atlas        ║
    ║  🚀 Port: {Config.PORT}                      ║
    ║  🐛 Debug: {Config.DEBUG}                    ║
    ╚════════════════════════════════════╝
    """)
    app.run(host='0.0.0.0', port=Config.PORT, debug=Config.DEBUG)