from backend.TextPreprocessingUtils import vectorize_text_data
import subprocess
import json
import os

venv_path = os.path.abspath(os.path.join(os.getcwd(), 'model/tf-env/Scripts/python.exe'))
file_path = os.path.abspath(os.path.join(os.getcwd(), 'model/classify_text.py'))
input_path = os.path.abspath(os.path.join(os.getcwd(), 'model/input.pkl'))
xtrain, xtest, ytrain, ytest = vectorize_text_data('model/data/raw_data.csv')
input = xtest.iloc[2]

input.to_pickle(input_path)

result = subprocess.run([venv_path, file_path, input_path],
                        capture_output=True,
                        text=True)

try:
    predicted_class = json.loads(result.stdout)
    print(predicted_class)
except json.JSONDecodeError:
    print('Json decode error')
    print(result.stdout)
    print(result.stderr)