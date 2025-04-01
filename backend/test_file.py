from TextPreprocessingUtils import vectorize_text_data
import pandas as pd
import joblib
import sklearn


svm = joblib.load("svm.pkl")
xtrain, xtest, ytrain, ytest = vectorize_text_data("model/data/raw_data.csv")

print(svm.score(xtest.to_numpy(), ytest.to_numpy()))