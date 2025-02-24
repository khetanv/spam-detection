import tensorflow as tf
import numpy as np
import sys
import pandas as pd
import json

#Assuming embedded values are passed using json
def classify_text(data_path):
    CNN = tf.keras.models.load_model("model/spam_detection_model_CNN.keras")
    probability_model = tf.keras.Sequential([       #Convert model output (logits) to probabilities
        CNN,
        tf.keras.layers.Softmax()
    ])
    embedded_text = pd.read_pickle(data_path)
    print(embedded_text, file=sys.stderr)
    predictions = probability_model(embedded_text).numpy()
    print(predictions, file=sys.stderr)
    return np.argmax(predictions)

if __name__ == "__main__":
    input = sys.argv[1]
    print(input, file=sys.stderr)
    predicted_class = classify_text(input)

    result = {
        "predicted_class": predicted_class
    }

    print(json.dumps(result))