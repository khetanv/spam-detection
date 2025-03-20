from Preprocessing import preprocess_and_vectorize
import pandas as pd
import joblib

SVM = joblib.load("backend/processing/svm.pkl")
raw_data = pd.read_csv("model/data/raw_data.csv")
print(raw_data.shape)
for x in range(raw_data.shape[0]):
    embedded_text = preprocess_and_vectorize(raw_data.iat[x,0])
    if(SVM.predict(embedded_text.reshape(1,-1))[0] == 1):
        print(raw_data.iat[x,0])