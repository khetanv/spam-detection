import tensorflow as tf
import numpy as np
import sys
import json

def classify_text(embedded_text):
    CNN = tf.keras.models.load_model("spam_detection_model_CNN.keras")
    probability_model = tf.keras.Sequential([
        CNN,
        tf.keras.layers.Softmax()
    ])
    predictions = probability_model(embedded_text).numpy()
    return np.argmax(predictions)

if __name__ == "__main__":
    input = sys.argv[2]
    predicted_class = classify_text(input)

    result = {
        "predicted_class": predicted_class
    }

    print(json.dumps(result))