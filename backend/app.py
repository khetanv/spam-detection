from flask import Flask, request, jsonify, requests
from flask_cors import CORS
<<<<<<< Updated upstream
from Preprocessing import testcase  # Import the function here
=======
from backend.Preprocessing import preprocess_and_vectorize  # Import the function here
import subprocess
import json
>>>>>>> Stashed changes

app = Flask(__name__)
CORS(app)


@app.route('/process', methods=['POST'])
def process_data():
    data = request.get_json()

    if not data or not "text" in data:
        return jsonify({"error": "No text provided"}), 400

    try:
        result = testcase(data['text'])
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/predict', methods=['GET'])
def classify_text():
    response = request.get.args('input', '')
    vectorized_text = preprocess_and_vectorize(response)
    venv_path = "./model/tf-env/python.exe"
    helper_file = "./model/classify_text.py"
    result = subprocess.run([venv_path, helper_file, vectorized_text],
                   capture_output=True,
                   text=True)
    try:
        predicted_class = json.loads(result.stdout)
        return predicted_class
    except json.JSONDecodeError:
        print("JSON decode error")

    

#for testing purposes
@app.route('/')
def home():
    return "Hello, World!"



if __name__ == '__main__':
    app.run(debug=True)

