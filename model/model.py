import pandas as pd

from backend.TextPreprocessingUtils import vectorize_text_data

xtrain, xtest, ytrain, ytest = vectorize_text_data("model/data/raw_data.csv")



