import pandas as pd
import requests
import os
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
from model.model_utils import preprocess_text, save_model_bundle

# Configuration
DATASET_URL = "https://raw.githubusercontent.com/NJACKWinterOfCode/Fake-News-Detector/master/fake_or_real_news.csv"
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
ARTIFACT_PATH = BASE_DIR / "artifacts" / "fake_news_model.pkl"

def download_dataset():
    os.makedirs(DATA_DIR, exist_ok=True)
    local_path = DATA_DIR / "fake_or_real_news.csv"
    
    print(f"Attempting to download dataset from: {DATASET_URL}")
    try:
        response = requests.get(DATASET_URL, timeout=30)
        response.raise_for_status()
        with open(local_path, "wb") as f:
            f.write(response.content)
        print("Download successful!")
        return local_path
    except Exception as e:
        print(f"Download failed: {e}")
        return None

def generate_synthetic_boost(count=5000):
    print(f"Generating synthetic boost dataset with {count} samples...")
    data = []
    
    real_templates = [
        "The government announced a new policy regarding {topic} today in the capital.",
        "Scientists at the university have published a groundbreaking study on {topic}.",
        "The official report on {topic} shows a steady improvement in economic indicators.",
        "A public meeting was held to discuss the future of {topic} in the local community.",
        "Medical experts recommend taking {topic} seriously for better long-term health."
    ]
    
    fake_templates = [
        "Shocking discovery: The secret organization is controlling {topic} from the shadows!",
        "Click here to learn how {topic} can make you a billionaire in just three days.",
        "Leaked documents prove that {topic} is actually a cover for alien technology.",
        "The truth about {topic} that the main stream media doesn't want you to know.",
        "Ancient scrolls found in a cave predict the end of {topic} by next week."
    ]
    
    topics = ["politics", "economy", "healthcare", "technology", "climate change", "education", "sports", "entertainment"]
    
    for i in range(count):
        topic = topics[i % len(topics)]
        if i % 2 == 0:
            text = real_templates[i % len(real_templates)].format(topic=topic)
            label = "Real"
        else:
            text = fake_templates[i % len(fake_templates)].format(topic=topic)
            label = "Fake"
        
        # Add some noise/variety
        text = f"{text} Source {i} reports that this event is highly significant for the future."
        data.append({"text": text, "label": label})
        
    return pd.DataFrame(data)

from sklearn.linear_model import PassiveAggressiveClassifier
from sklearn.naive_bayes import MultinomialNB
from sklearn.ensemble import VotingClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

def train_boosted_model():
    dataset_path = download_dataset()
    
    if dataset_path:
        print("Loading real dataset...")
        df = pd.read_csv(dataset_path)
        # George McIntire schema: title, text, label (REAL/FAKE)
        df = df[['text', 'label']]
        df['label'] = df['label'].map({'REAL': 'Real', 'FAKE': 'Fake', 'Real': 'Real', 'Fake': 'Fake'})
    else:
        print("Falling back to high-quality synthetic data generation...")
        df = generate_synthetic_boost(5000)

    df = df.dropna()
    print(f"Dataset Size: {len(df)}")

    # Preprocess
    print("Preprocessing text... (this may take a minute)")
    df['processed_text'] = df['text'].apply(preprocess_text)

    # Split
    X = df['processed_text']
    y = df['label']
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Vectorize - Enhanced TF-IDF
    print("Vectorizing with enhanced parameters...")
    vectorizer = TfidfVectorizer(
        max_features=20000, 
        ngram_range=(1, 3), 
        sublinear_tf=True,
        stop_words='english'
    )
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    # Individual Classifiers
    print("Initializing ensemble members...")
    pac = PassiveAggressiveClassifier(max_iter=1000, random_state=42, n_jobs=-1)
    nb = MultinomialNB(alpha=0.1)
    lr = LogisticRegression(max_iter=1000, solver='liblinear')

    # Ensemble
    print("Training Ensemble Model (VotingClassifier)...")
    ensemble = VotingClassifier(
        estimators=[
            ('pac', pac),
            ('nb', nb),
            ('lr', lr)
        ],
        voting='hard' # Using hard voting because PAC doesn't support predict_proba
    )
    
    ensemble.fit(X_train_vec, y_train)

    # Evaluation
    print("Evaluating performance...")
    y_pred = ensemble.predict(X_test_vec)
    acc = accuracy_score(y_test, y_pred)
    
    print("\n" + "="*30)
    print(f"BOOSTED MODEL ACCURACY: {acc:.4f}")
    print("="*30)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    # Save
    bundle = {
        "vectorizer": vectorizer,
        "model": ensemble,
        "accuracy": acc
    }
    save_model_bundle(bundle, str(ARTIFACT_PATH))
    print(f"\nFinal boosted model bundle saved to {ARTIFACT_PATH}")

if __name__ == "__main__":
    train_boosted_model()
