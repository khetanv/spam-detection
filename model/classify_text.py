import sys
import json
import joblib
import numpy as np
import tensorflow as tf
from backend.TextPreprocessingUtils import preprocess_text  # Import text preprocessing function

# Load the trained TF-IDF vectorizer
vectorizer = joblib.load("tfidf_vectorizer.pkl")

# Load the trained spam detection model
CNN = tf.keras.models.load_model("spam_detection_model_CNN.keras")

def classify_text(text):

    processed_text = preprocess_text(text)

    embedded_text = vectorizer.transform([processed_text]).toarray()  # Shape: (1, vocab_size)

    embedded_text = np.array(embedded_text).reshape(1, -1)

    probability_model = tf.keras.Sequential([ #Convert model output (logits) to probabilities
        CNN,
        tf.keras.layers.Softmax()
    ])

    predictions = probability_model(embedded_text).numpy()

    # Extract spam probability (assuming binary classification: [ham, spam])
    spam_probability = round(predictions[0][1] * 100, 2)  # Convert to percentage

    return spam_probability

if __name__ == "__main__":
    try:
        # Read input JSON from Flask subprocess
        input_json = sys.argv[1]  # Flask sends input as a JSON string
        input_data = json.loads(input_json)  # Convert to Python dict

        # Extract raw text input
        input_text = input_data.get("text", "")

        # Classify the text
        result = classify_text(input_text)

        # Output result as JSON
        print(json.dumps(result))  # Send output back to Flask

    except json.JSONDecodeError:
        print(json.dumps({"error": "Invalid JSON input"}))  # Handle incorrect JSON
    except Exception as e:
        print(json.dumps({"error": str(e)}))  # Handle unexpected errors