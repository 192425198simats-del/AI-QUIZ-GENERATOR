"""
Flask routes for quiz actions: /upload, /generate_quiz, /evaluate
"""
import os
import json
import sys
from pathlib import Path

# Add parent directory to path for imports
sys.path.insert(0, str(Path(__file__).parent.parent))

from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename

from ai_engine.file_extractor import extract_text
# Lazy import for QuestionGenerator to avoid loading transformers on startup

quiz_bp = Blueprint('quiz', __name__)

# init generator lazily
_generator = None

def get_generator():
    global _generator
    if _generator is None:
        from ai_engine.question_generator import QuestionGenerator
        model_name = os.environ.get('MODEL_NAME', 't5-small')
        _generator = QuestionGenerator(model_name=model_name)
    return _generator


@quiz_bp.route('/upload', methods=['POST'])
def upload_file():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file part in the request'}), 400
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        filename = secure_filename(file.filename)
        text = extract_text(file)
        
        if not text or len(text.strip()) < 10:
            return jsonify({'error': 'Could not extract text from file or file is empty'}), 400
        
        return jsonify({'text': text, 'filename': filename})
    except Exception as e:
        print(f"Error uploading file: {str(e)}")
        return jsonify({'error': f'Failed to process file: {str(e)}'}), 500


@quiz_bp.route('/generate_quiz', methods=['POST'])
def generate_quiz():
    try:
        data = request.get_json() or {}
        text = data.get('text', '')
        topic = data.get('topic', 'Extracted Topic')
        difficulty = data.get('difficulty', 'Medium')
        max_q = int(data.get('max_q', 10))
        question_types = data.get('question_types', ['MCQ', 'True/False', 'Short Answer'])
        
        # Validate inputs
        if not text or len(text.strip()) < 20:
            return jsonify({'error': 'Text too short to generate quiz. Please provide at least 20 characters.'}), 400
        
        # Limit max questions to prevent timeouts (up to 100)
        if max_q > 100:
            max_q = 100
        elif max_q < 1:
            max_q = 10
        
        # Validate question types
        valid_types = ['MCQ', 'True/False', 'Short Answer']
        question_types = [qt for qt in question_types if qt in valid_types]
        if not question_types:
            question_types = ['MCQ', 'True/False']
        
        # Get or initialize the generator
        gen = get_generator()
        
        # Generate quiz with selected types
        quiz = gen.generate_questions(
            text, 
            topic=topic, 
            difficulty=difficulty, 
            max_q=max_q,
            question_types=question_types
        )
        
        return jsonify(quiz)
    except Exception as e:
        # Log the error
        print(f"Error generating quiz: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Failed to generate quiz: {str(e)}'}), 500


@quiz_bp.route('/evaluate', methods=['POST'])
def evaluate():
    try:
        data = request.get_json() or {}
        quiz = data.get('quiz')
        answers = data.get('answers')
        
        if not quiz or not answers:
            return jsonify({'error': 'Quiz and answers are required'}), 400
        
        results = []
        score = 0
        for i, q in enumerate(quiz.get('questions', [])):
            correct = False
            correct_answer = q.get('answer')
            user_ans = answers.get(str(i))
            
            # Normalize strings
            if user_ans is None:
                user_ans = ''
            if isinstance(correct_answer, list):
                # MCQ, answer may be a string
                correct_norm = [str(x).strip().lower() for x in correct_answer]
                user_norm = str(user_ans).strip().lower()
                correct = user_norm in correct_norm or user_norm == str(q.get('answer')).strip().lower()
            else:
                correct = str(user_ans).strip().lower() == str(correct_answer).strip().lower()
            
            if correct:
                score += 1
            results.append({'index': i, 'correct': correct, 'correct_answer': correct_answer, 'user_answer': user_ans})
        
        total = len(quiz.get('questions', []))
        percent = (score / total * 100) if total else 0
        return jsonify({'score': score, 'total': total, 'percent': percent, 'details': results})
    except Exception as e:
        print(f"Error evaluating quiz: {str(e)}")
        return jsonify({'error': f'Failed to evaluate quiz: {str(e)}'}), 500
