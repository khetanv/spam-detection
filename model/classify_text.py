import sys
import json
import joblib
import numpy as np
import tensorflow as tf
from sklearn.decomposition import TruncatedSVD
from backend.TextPreprocessingUtils import preprocess_text

# Load the trained TF-IDF vectorizer
vectorizer = joblib.load("model/tfidf_vectorizer.pkl")

# Load the trained spam detection model
CNN = tf.keras.models.load_model("model/spam_detection_model_CNN.keras")
svd = joblib.load('model/svd.pkl')

def classify_text(text):

    processed_text = preprocess_text(text)

    embedded_text = vectorizer.transform([processed_text]).toarray()  # Shape: (1, vocab_size)
    reduced_text = svd.transform(embedded_text)
    # embedded_text = np.array(embedded_text).reshape(1, -1)

    probability_model = tf.keras.Sequential([ #Convert model output (logits) to probabilities
        CNN,
        tf.keras.layers.Softmax()
    ])

    predictions = probability_model.predict(reduced_text)
    print("Model predicted Succesfully!")
    print(predictions)

    # Extract spam probability (assuming binary classification: [ham, spam])
    # spam_probability = round(predictions[0][0] * 100, 2)  # Convert to percentage

    return 1

if __name__ == "__main__":
    try:

        input_json = sys.argv[1]  # Flask sends input as a JSON string
        input_data = json.loads(input_json)

        # Extract raw text input
        input_text = input_data.get("text", "")

        # Classify the text
        result = classify_text(input_text)

        # Output result as JSON
        print(json.dumps(result))

    except json.JSONDecodeError:
        print(json.dumps({"error": "Invalid JSON input"}))
    except Exception as e:
        print(json.dumps({"error": str(e)}))  # Handle unexpected errors