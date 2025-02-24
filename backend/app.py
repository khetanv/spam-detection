from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import json
import os

app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['GET'])
def classify_text():
    """Predicts whether the input text is spam or not."""
    input_text = request.args.get('input', '')

    if not input_text:
        return jsonify({"error": "No input provided"}), 400

    try:
        # Convert text to JSON format
        input_data = json.dumps({"text": input_text})

        # Define paths for Python environment and classifier script
        venv_path = "./model/tf-env/python.exe"
        helper_file = "./model/classify_text.py"

        # Run classification script using subprocess
        result = subprocess.run(
            [venv_path, helper_file, input_data],
            capture_output=True,
            text=True
        )

        # Parse JSON output from classify_text.py
        predicted_result = json.loads(result.stdout)

        return jsonify(predicted_result)

    except json.JSONDecodeError:
        return jsonify({"error": "JSON decode error in classify_text.py output"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# For testing purposes
@app.route('/')
def home():
    return "Hello, World!"


if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
