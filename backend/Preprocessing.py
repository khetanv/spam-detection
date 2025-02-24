import nltk
import string
import sklearn
from nltk import word_tokenize, WordNetLemmatizer
from nltk.corpus import stopwords
from sklearn.feature_extraction.text import TfidfVectorizer
from backend.TextPreprocessingUtils import preprocess_text

# Download necessary resources for nltk preprocessing
nltk.download('punkt')
nltk.download('punkt_tab')
nltk.download('stopwords')


def preprocess_and_vectorize(text):
    preprocess_text(text)
    # Use the entire sentence for TF-IDF vectorization
    vectorizer = TfidfVectorizer()
    vectorized_data = vectorizer.fit_transform([text])

    return {
        "feature_names": vectorizer.get_feature_names_out(),
        "tfidf_matrix": vectorized_data.toarray(),
    }




