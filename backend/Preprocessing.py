import nltk
import string
import sklearn
from nltk.corpus import stopwords
from sklearn.feature_extraction.text import TfidfVectorizer

# Download necessary resources for nltk preprocessing
nltk.download('punkt')
nltk.download('punkt_tab')
nltk.download('stopwords')


def preprocess_and_vectorize(text):
    # Tokenize and preprocess text
    tokens = nltk.word_tokenize(text)
    tokens = [word for word in tokens if word not in string.punctuation]

    # Remove stopwords and convert to lowercase
    list_stopwords = stopwords.words('english')
    tokens = [word.lower() for word in tokens if word.lower() not in list_stopwords]

    # Combine tokens back into a single cleaned sentence
    cleaned_text = " ".join(tokens)

    # Use the entire sentence for TF-IDF vectorization
    vectorizer = TfidfVectorizer()
    vectorized_data = vectorizer.fit_transform([cleaned_text])

    return {
        "feature_names": vectorizer.get_feature_names_out(),
        "tfidf_matrix": vectorized_data.toarray(),
    }


print(preprocess_and_vectorize("The Nice  is small Dog large big and green"))


