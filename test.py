import nltk
import string
from nltk.corpus import stopwords
nltk.download('punkt_tab')
nltk.download('stopwords')

# Tokenize text
text = input("Enter text: ")

tokens = nltk.word_tokenize(text)
tokens = [word for word in tokens if word not in string.punctuation]

list_stopwords = stopwords.words('english')
tokens = [word for word in tokens if word not in list_stopwords]

print(tokens)