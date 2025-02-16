# Project Overview
This project is developed as part of the SwEng 2025 module (CSU22013-CSU33013) with Microsoft.
Project progress and information is available at https://www.notion.so/Group-11-SOFTWARE-ENGINEERING-1890d41a6f3c80609105dd322af866dd .

Team Members:
- Elizabeth O'Sullivan (team lead/ documentation)
- Vansh Khetan (product owner)
- Harry Fitzpatrick (Backend Team lead)
- Arnav Sanghi (Frontend Team Lead)
- Joe Reidy (NLP team - Joint lead)
- Lukas Anderson (NLP team - Joint lead)


# Dataset Documentation
We sourced our training data from the paper "Seven Months with the Devils: A Long-Term Study of Content Polluters on Twitter" 
published in ICWSM 2011. The original dataset, which can be found in "model/data" contains over 2 million spam tweets and 
over 3 million ligitimate tweets. We have chosen 600,000 legitimate tweets and 120,000 spam tweets to make up our training,
testing, and verification data. This data was then shuffled to ensure proper distribution of spam and legitimate tweets.
The file "raw_data.csv" contains these tweets.

## Dataset Format
A 0 represents a legitimate tweet
A 1 represents a spam tweet
