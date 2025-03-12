from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
from Preprocessing import preprocess_and_vectorize
import tensorflow as tf
import os
import nltk
nltk.download('wordnet')


# Load the trained spam detection model
CNN = tf.keras.models.load_model("processing/spam_detection_model_CNN.keras")

# Load the fitted SVD
svd = joblib.load('processing/svd.pkl')

app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['POST'])
def classify_text():
    data = request.get_json()
    
    if not data or 'text' not in data:
        return jsonify({"error": "No input provided"}), 400

    input_text = data['text']

    embedded_text = preprocess_and_vectorize(input_text)
    reduced_text = svd.transform(embedded_text)

    prediction = CNN.predict(reduced_text, verbose=0)
    predicted_class = int(prediction[0][0] > 0.5)

    return jsonify(predicted_class)

@app.route('/')
def home():
    return "Hello, World!"

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)


