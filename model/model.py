import pandas as pd
from sklearn.svm import SVC
from sklearn.utils.class_weight import compute_class_weight
import joblib
from backend.TextPreprocessingUtils import vectorize_text_data


xtrain, xtest, ytrain, ytest = vectorize_text_data("model/data/raw_data.csv")

svm = SVC(kernel='rbf', C=1.0, class_weight='balanced', verbose=True)
svm.fit(xtrain.to_numpy(), ytrain.to_numpy())

joblib.dump(svm, 'svm.pkl')