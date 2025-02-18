import pandas as pd

from backend.TextPreprocessingUtils import vectorize_text_data

train, test = vectorize_text_data("model/data/raw_data.csv")
print(train)
print(test)


