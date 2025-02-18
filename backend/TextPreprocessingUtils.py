import string
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from nltk.stem import WordNetLemmatizer
import pandas as pd


#Text Preprocessing
def preprocess_text(text):
    if not isinstance(text, str):
        return ""
    # Convert to lowercase
    text = text.lower()

    # Tokenize the text
    tokens = word_tokenize(text)

    # Initialize stopwords and lemmatizer
    stop_words = set(stopwords.words("english"))
    lemmatizer = WordNetLemmatizer()

    # Remove stopwords and punctuation, and lemmatize tokens
    processed_tokens = [
        lemmatizer.lemmatize(word) for word in tokens
        if word.isalpha() and word not in stop_words
    ]

    return " ".join(processed_tokens)


#  Process Dataset, Split into Train/Test, and Use TF-IDF
def vectorize_text_data(input_csv, output_train_file="train_data.csv", output_test_file="test_data.csv"):

    # Load the input CSV into a DataFrame
    print("Loading data...")
    df = pd.read_csv(input_csv)

    df = pd.read_csv(input_csv, header=None)
    df.columns = ['message', 'spam_label']
    print("Preprocessing text data...")
    df['processed_message'] = df['message'].apply(preprocess_text)

    print("Splitting data into training and testing sets...")
    X_train, X_test, y_train, y_test = train_test_split(
        df['processed_message'], df['spam_label'], test_size=0.2, random_state=42
    )

    # Initialize the TF-IDF Vectorizer
    print("Vectorizing text data with TF-IDF...")
    tfidf_vectorizer = TfidfVectorizer(max_features=10000, min_df=5, max_df=0.7)

    # Fit the vectorizer on the training set and transform both train and test
    X_train_tfidf = tfidf_vectorizer.fit_transform(X_train)
    X_test_tfidf = tfidf_vectorizer.transform(X_test)

    # Save the Train/Test Data to CSV
    print(f"Saving training data to {output_train_file}...")
    train_df = pd.DataFrame(X_train_tfidf.toarray(), columns=tfidf_vectorizer.get_feature_names_out())
    train_df['spam_label'] = y_train.reset_index(drop=True)
    train_df.to_csv(output_train_file, index=False)

    print(f"Saving testing data to {output_test_file}...")
    test_df = pd.DataFrame(X_test_tfidf.toarray(), columns=tfidf_vectorizer.get_feature_names_out())
    test_df['spam_label'] = y_test.reset_index(drop=True)
    test_df.to_csv(output_test_file, index=False)

    print("TF-IDF vectorization completed, and data saved successfully!")


if __name__ == "__main__":
    vectorize_text_data("model/data/raw_data.csv", "model/data/train_data.csv", "model/data/test_data.csv")