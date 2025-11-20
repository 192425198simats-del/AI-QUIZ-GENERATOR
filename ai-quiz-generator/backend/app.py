"""
Main Flask app for AI Quiz Generator
"""
import os
import warnings
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Suppress warnings
warnings.filterwarnings('ignore')
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'

load_dotenv()

app = Flask(__name__)

# Configure CORS to allow all origins (for development)
CORS(app, resources={
    r"/api/*": {
        "origins": ["*"],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"],
        "supports_credentials": True
    }
})

# Health check endpoint
@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'ok', 
        'message': 'Backend is running',
        'endpoints': {
            'upload': '/api/upload',
            'generate': '/api/generate_quiz',
            'evaluate': '/api/evaluate'
        }
    }), 200

# register blueprint
from routes.quiz_routes import quiz_bp

app.register_blueprint(quiz_bp, url_prefix='/api')

if __name__ == '__main__':
    # Set UTF-8 encoding for Windows console
    import sys
    if sys.platform == 'win32':
        try:
            sys.stdout.reconfigure(encoding='utf-8')
        except:
            pass
    
    host = os.environ.get('HOST', '127.0.0.1')
    port = int(os.environ.get('PORT', 5000))
    print(f"\n{'='*60}")
    print("AI Quiz Generator Backend Starting...")
    print(f"{'='*60}")
    print(f"Server: http://{host}:{port}")
    print(f"Health Check: http://{host}:{port}/health")
    print(f"API Endpoints: http://{host}:{port}/api/...")
    print(f"{'='*60}\n")
    app.run(host=host, port=port, debug=True, use_reloader=True)
