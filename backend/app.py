# ============================================================================
# FLASK BACKEND - Color Vision Pro API
# ============================================================================

from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import cv2
import numpy as np
from tensorflow import lite
import base64
from PIL import Image
import io
import logging
from datetime import datetime

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB

# Load TFLite models
logger.info("Loading TFLite models...")
MODELS = {
    'protanopia': lite.Interpreter(model_path='models/protanopia_unet.tflite'),
    'deuteranopia': lite.Interpreter(model_path='models/deuteranopia_unet.tflite'),
    'tritanopia': lite.Interpreter(model_path='models/tritanopia_unet.tflite'),
}

# Allocate tensors
for model_name, interpreter in MODELS.items():
    try:
        interpreter.allocate_tensors()
        logger.info(f"✓ {model_name} model loaded successfully")
    except Exception as e:
        logger.error(f"Error loading {model_name} model: {e}")

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def process_image_with_model(image_array, model_type):
    """Process image with TFLite model"""
    try:
        interpreter = MODELS[model_type]
        
        # Resize to 256x256
        image_resized = cv2.resize(image_array, (256, 256))
        image_normalized = image_resized.astype(np.float32) / 255.0
        
        # Get input/output details
        input_details = interpreter.get_input_details()
        output_details = interpreter.get_output_details()
        
        # Prepare input tensor
        input_shape = input_details[0]['shape']
        input_data = np.expand_dims(image_normalized, 0).astype(np.float32)
        
        # Run inference
        interpreter.set_tensor(input_details[0]['index'], input_data)
        interpreter.invoke()
        
        # Get output
        output_data = interpreter.get_tensor(output_details[0]['index'])
        output_image = (output_data[0] * 255).astype(np.uint8)
        
        return output_image
    
    except Exception as e:
        logger.error(f"Error processing image: {e}")
        raise

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'ok',
        'message': 'Color Vision Pro Backend is running',
        'timestamp': datetime.now().isoformat()
    }), 200

@app.route('/api/models', methods=['GET'])
def get_models():
    """Get available models info"""
    return jsonify({
        'models': list(MODELS.keys()),
        'status': 'all models loaded',
        'version': '1.0'
    }), 200

@app.route('/api/process-image', methods=['POST'])
def process_image():
    """Process image and apply color correction"""
    try:
        # Validate request
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        image_file = request.files['image']
        model_type = request.form.get('type', 'protanopia')
        
        # Validate file
        if image_file.filename == '':
            return jsonify({'error': 'No selected file'}), 400
        
        if not allowed_file(image_file.filename):
            return jsonify({'error': 'Invalid file type. Allowed: ' + ', '.join(ALLOWED_EXTENSIONS)}), 400
        
        if model_type not in MODELS:
            return jsonify({'error': f'Invalid model type. Available: {list(MODELS.keys())}'}), 400
        
        # Read and process image
        img_stream = io.BytesIO(image_file.read())
        img = Image.open(img_stream).convert('RGB')
        img_array = np.array(img)
        
        # Convert RGB to BGR for OpenCV
        img_bgr = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
        
        logger.info(f"Processing image with {model_type} model")
        # Process with model
        corrected = process_image_with_model(img_bgr, model_type)
        
        # Convert back to RGB for web display
        corrected_rgb = cv2.cvtColor(corrected, cv2.COLOR_BGR2RGB)
        
        # Encode to base64
        _, buffer = cv2.imencode('.png', corrected_rgb)
        corrected_base64 = base64.b64encode(buffer).decode('utf-8')
        
        logger.info(f"Successfully processed image")
        return jsonify({
            'status': 'success',
            'corrected_image': corrected_base64,
            'model_used': model_type,
            'timestamp': datetime.now().isoformat()
        }), 200
    
    except Exception as e:
        logger.error(f"Error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/batch-process', methods=['POST'])
def batch_process():
    """Process multiple images"""
    try:
        if 'images' not in request.files:
            return jsonify({'error': 'No images provided'}), 400
        
        model_type = request.form.get('type', 'protanopia')
        images = request.files.getlist('images')
        
        results = []
        for image_file in images:
            if image_file.filename == '' or not allowed_file(image_file.filename):
                continue
            
            img_stream = io.BytesIO(image_file.read())
            img = Image.open(img_stream).convert('RGB')
            img_array = np.array(img)
            img_bgr = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
            
            corrected = process_image_with_model(img_bgr, model_type)
            corrected_rgb = cv2.cvtColor(corrected, cv2.COLOR_BGR2RGB)
            
            _, buffer = cv2.imencode('.png', corrected_rgb)
            corrected_base64 = base64.b64encode(buffer).decode('utf-8')
            
            results.append({
                'filename': image_file.filename,
                'corrected_image': corrected_base64
            })
        
        return jsonify({
            'status': 'success',
            'count': len(results),
            'results': results
        }), 200
    
    except Exception as e:
        logger.error(f"Error: {e}")
        return jsonify({'error': str(e)}), 500

@app.errorhandler(413)
def request_entity_too_large(error):
    return jsonify({'error': 'File too large. Max size: 16MB'}), 413

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    logger.info("🚀 Starting Color Vision Pro Backend...")
    logger.info("Available models: " + ', '.join(MODELS.keys()))
    app.run(
        debug=False,
        host='0.0.0.0',
        port=int(os.environ.get('PORT', 5000)),
        threaded=True
    )
