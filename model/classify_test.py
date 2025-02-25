from backend.TextPreprocessingUtils import vectorize_text_data
import subprocess
import json
import os

venv_path = os.path.abspath(os.path.join(os.getcwd(), 'tf-env/Scripts/python.exe'))
file_path = os.path.abspath(os.path.join(os.getcwd(), 'model/classify_text.py'))
input = {
    'text': 'tHIS guy is walking crazy! 😊😎 https://someguy.com'
}

result = subprocess.run([venv_path, file_path, json.dumps(input)],
                        capture_output=True,
                        text=True)

try:
    predicted_class = json.loads(result.stdout)
    print(predicted_class)
except json.JSONDecodeError:
    print('Json decode error')
    print(result.stdout)
    print(result.stderr)