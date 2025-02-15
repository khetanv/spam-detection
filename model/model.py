import pandas as pd

print ("Reading csv file...")
test_data = pd.read_csv("model/data/test_data.csv")

for x in range(test_data.shape[1]):
    tfidf_score = test_data.iloc(0,x)
    if (tfidf_score > 0.0):
        print(test_data.columns[x])
