from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
from sklearn.svm import SVC
from Preprocessing import preprocess_and_vectorize
from TextPreprocessingUtils import preprocess_for_cnn
import tensorflow as tf
import os
import numpy as np
import nltk
nltk.download('wordnet')


# Load the trained spam detection model
svm = joblib.load("svm.pkl")
cnn = tf.keras.models.load_model("cnn.keras")
tokenizer = joblib.load("cnn_model_info.pkl")["tokenizer"]

app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['POST'])
def classify_text():
    data = request.get_json()
    
    if not data or 'text' not in data:
        return jsonify({"error": "No input provided"}), 400

    input_text = data['text']
    input_model = data['model']
    model = svm
    embedded_text = preprocess_and_vectorize(input_text)
    embedded_text = embedded_text.reshape(1, -1)
    prediction = model.predict(embedded_text)
    print(prediction)
    predicted_class = 0 if prediction[0] == 0 else 1

    return jsonify(predicted_class)


@app.route('/')
def home():
    return "Hello, World!"

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)


