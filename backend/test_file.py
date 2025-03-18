from Preprocessing import preprocess_and_vectorize
import pandas as pd
import tensorflow as tf
import joblib

raw_data = pd.read_csv('model/data/raw_data.csv')
CNN = tf.keras.models.load_model("backend/processing/spam_detection_model_CNN.keras")
svd = joblib.load('backend/processing/svd.pkl')


for x in range(raw_data.shape[0]):
    embedded_text = preprocess_and_vectorize(raw_data.iat[x, 0])
    reduced_text = svd.transform(embedded_text)
    prediction = CNN.predict(reduced_text, verbose=0)
    predicted_class = (prediction[0][0] > 0.5).astype(int)
    if (predicted_class == 1):
        print(raw_data.iat[x, 0])
    