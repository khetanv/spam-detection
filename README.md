# Project Overview
This project is developed as part of the SwEng 2025 module (CSU22013-CSU33013) with Microsoft.


Project progress and management information is available at 
https://www.notion.soGroup-11-SOFTWARE-ENGINEERING-1890d41a6f3c80609105dd322af866dd .

Team Members:
- Elizabeth O'Sullivan (team lead/ documentation)
- Vansh Khetan (product owner)
- Harry Fitzpatrick (Backend Team lead)
- Arnav Sanghi (Frontend Team Lead)
- Joe Reidy (NLP team - Joint lead)
- Lukas Anderson (NLP team - Joint lead)

# Manual Setup Guide 
# Backend Setup

Ensure Prerequisites:
Install Python 3.8+ and pip on your system.
Install Flask and necessary dependencies.

Check if Python and pip are installed:
python --version
pip --version

Navigate to Backend Directory:

cd backend

Create a Virtual Environment (Recommended):

python -m venv venv
source venv/bin/activate   # On Windows, use: venv\Scripts\activate

Install Dependencies:

pip install -r requirements.txt

Run the Backend Server:

python app.py

The backend server should now be running at http://localhost:5000 (or your configured port).


# Frontend Setup
Ensure Prerequisites:

Install Node.js (version 16+) and npm.

Check if Node.js and npm are installed:

node -v
npm -v

Navigate to Frontend Directory:

cd frontend

Install Dependencies:

npm install

Start the Frontend Development Server:

npm run dev

The frontend application should now be running at http://localhost:3000.

# Model Setup
Prerequisites:
Install Python and pip on your machine (any python version 3 will work, we use 3.12.8)

Check your python version:
-> python

Create a virtual environment to hold dependencies (recommended to prevent version conflicts but 
if you would like to install dependencies locally follow the install steps in a terminal of your choice):
-> python -m venv tf-env   ("tf-env" is the name of the environment, can be changed if you like)

Activate the virtual environment:
-> tf-env/Scripts/activate
(You should now see the name of you environment next to the command line)

Install dependencies:
-> pip install tensorflow
-> pip install pandas
-> pip install nltk
(add more as we use them)

Finally, run the model code from the virtual environment. 
NOTE: If you would like to run the code in VSCode, you must select the virtual environment as the interpreter.
To do this, press CRTL + SHIFT + P and search for "Python: Select Interpreter". Choose the correct environment and 
run your code!

# Dataset Documentation
We sourced our training data from the paper "Seven Months with the Devils: A Long-Term Study of Content Polluters on Twitter" 
published in ICWSM 2011. The original dataset, which can be found in "model/data" contains over 2 million spam tweets and 
over 3 million ligitimate tweets. We have chosen 600,000 legitimate tweets and 120,000 spam tweets to make up our training,
testing, and verification data. This data was then shuffled to ensure proper distribution of spam and legitimate tweets.
The file "raw_data.csv" contains these tweets.

## Dataset Format
A 0 represents a legitimate tweet
A 1 represents a spam tweet
