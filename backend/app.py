from flask import Flask, request, jsonify
from flask_cors import CORS
from Preprocessing import testcase  # Import the function here

app = Flask(__name__)
CORS(app)


@app.route('/process', methods=['POST'])
def process_data():
    data = request.get_json()

    if not data or not "text" in data:
        return jsonify({"error": "No text provided"}), 400

    try:
        result = testcase(data['text'])
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


#for testing purposes
@app.route('/')
def home():
    return "Hello, World!"



if __name__ == '__main__':
    app.run(debug=True)

