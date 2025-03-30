from TextPreprocessingUtils import vectorize_text_data
import pandas as pd
import joblib

cnn_model_info = joblib.load("model/cnn_model_info.pkl")
print(cnn_model_info)