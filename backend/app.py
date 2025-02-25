from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import json
import os
import joblib
from Preprocessing import preprocess_and_vectorize
import tensorflow as tf

app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['POST'])
def classify_text():
    """Predicts whether the input text is spam or not."""
    input_text = request.args.get('input', '')

    # Load the trained TF-IDF vectorizer
    vectorizer = joblib.load("processing/tfidf_vectorizer.pkl")

    # Load the trained spam detection model
    CNN = tf.keras.models.load_model("processing/spam_detection_model_CNN.keras")
    svd = joblib.load('processing/svd.pkl')

    embedded_text = preprocess_and_vectorize(input_text)

    reduced_text = svd.transform(embedded_text)
    # embedded_text = np.array(embedded_text).reshape(1, -1)

    prediction = CNN.predict(reduced_text, verbose=0)
    predicted_class = (prediction[0][0] > 0.5).astype(int)

    if not input_text:
        return jsonify({"error": "No input provided"}), 400

    try:
        if (predicted_class == 1):
            return jsonify("Spam!")
        else:
            return jsonify("Ham!")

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
