import contextlib
import io
import os
import pickle
import re
import pandas as pd
from collections import Counter
from pathlib import Path
from typing import Any, Dict

import requests

import nltk
from bs4 import BeautifulSoup
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize
from textblob import TextBlob


NLTK_RESOURCES = {
    "punkt": "tokenizers/punkt",
    "punkt_tab": "tokenizers/punkt_tab",
    "stopwords": "corpora/stopwords",
}

LEGACY_STYLISTIC_FEATURE_ORDER = (
    "exclamation_density",
    "question_density",
    "caps_ratio",
    "avg_word_len",
    "sensational_word_count",
)

CONTRACTION_MAP = {
    "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "hasn't": "has not", "haven't": "have not", "hadn't": "had not", "won't": "will not",
    "wouldn't": "would not", "don't": "do not", "doesn't": "does not", "didn't": "did not",
    "can't": "can not", "couldn't": "could not", "shouldn't": "should not", "mightn't": "might not",
    "mustn't": "must not", "it's": "it is", "he's": "he is", "she's": "she is",
    "that's": "that is", "there's": "there is", "i'm": "i am", "you're": "you are",
    "we're": "we are", "they're": "they are", "i've": "i have", "you've": "you have",
    "we've": "we have", "they've": "they have", "i'd": "i would", "you'd": "you would",
    "we'd": "we would", "they'd": "they would", "i'll": "i will", "you'll": "you will",
    "we'll": "we will", "they'll": "they will"
}



def ensure_nltk_resources() -> None:
    for resource_name, resource_path in NLTK_RESOURCES.items():
        try:
            nltk.data.find(resource_path)
        except LookupError:
            try:
                with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
                    nltk.download(resource_name, quiet=True, raise_on_error=False)
            except Exception:
                pass


ensure_nltk_resources()
STOP_WORDS = set(stopwords.words("english"))
LEMMATIZER = WordNetLemmatizer()

def apply_preprocessing(x):
    """Wrapper for DataFrame/Series apply to make it picklable in pipelines."""
    return x.apply(preprocess_text)


def preprocess_text(text: str) -> str:
    # 0. Contraction expansion
    text = (text or "").lower()
    for contraction, expansion in CONTRACTION_MAP.items():
        text = text.replace(contraction, expansion)
        
    # 1. Strip
    text = text.strip()
    
    # 2. Remove URLs
    text = re.sub(r'https?://\S+|www\.\S+', '', text)
    
    # 3. Remove HTML tags
    text = re.sub(r'<.*?>', '', text)
    
    # 4. Refined Character Cleaning: Preserve numbers and some punctuation if they might be meaningful
    # But for pure TF-IDF, we primarily want letters. We'll keep numbers for now as they can signify factual reporting.
    text = re.sub(r'[^a-zA-Z0-9\s]', '', text)
    
    # 5. Tokenize
    tokens = word_tokenize(text)
    
    # 6. Remove Stopwords and Lemmatize
    normalized_tokens = []
    for token in tokens:
        if token in STOP_WORDS or len(token) < 2:
            continue
        try:
            normalized_tokens.append(LEMMATIZER.lemmatize(token))
        except LookupError:
            normalized_tokens.append(token)
    
    return " ".join(normalized_tokens)


def extract_stylistic_features(text: str) -> Dict[str, float]:
    """Extracts linguistic and stylistic markers that distinguish fake from real news."""
    text = text or ""
    tokens = word_tokenize(text)
    word_count = len(tokens)
    
    if word_count == 0:
        return {
            "exclamation_density": 0.0,
            "question_density": 0.0,
            "caps_ratio": 0.0,
            "avg_word_len": 0.0,
            "sensational_word_count": 0.0,
            "lexical_diversity": 0.0,
            "noun_density": 0.0,
            "verb_density": 0.0,
            "adj_density": 0.0
        }

    # Density of sensational punctuation
    excl_count = text.count('!')
    ques_count = text.count('?')
    
    # Capitalization ratio
    caps_count = sum(1 for c in text if c.isupper())
    
    # Sensationalism markers
    sensational_markers = {"shocking", "breaking", "unbelievable", "secret", "exposed", "truth", "magic", "miracle"}
    sensational_word_count = sum(1 for w in tokens if w.lower() in sensational_markers)

    # Lexical Diversity (Type-Token Ratio)
    lexical_diversity = len(set(tokens)) / word_count

    # POS Tagging for deeper linguistic patterns
    try:
        tags = nltk.pos_tag(tokens)
        noun_count = sum(1 for _, tag in tags if tag.startswith('NN'))
        verb_count = sum(1 for _, tag in tags if tag.startswith('VB'))
        adj_count = sum(1 for _, tag in tags if tag.startswith('JJ'))
    except:
        noun_count, verb_count, adj_count = 0, 0, 0

    return {
        "exclamation_density": excl_count / word_count,
        "question_density": ques_count / word_count,
        "caps_ratio": caps_count / len(text) if len(text) > 0 else 0,
        "avg_word_len": sum(len(w) for w in tokens) / word_count,
        "sensational_word_count": sensational_word_count / word_count,
        "lexical_diversity": lexical_diversity,
        "noun_density": noun_count / word_count,
        "verb_density": verb_count / word_count,
        "adj_density": adj_count / word_count
    }


def get_stylistic_feats(texts):
    """Bridge function for sklearn FunctionTransformer.

    Keep the model-facing feature vector backward-compatible with saved
    artifacts that were trained on the original 5-feature style schema.
    """
    # Ensure texts is a 1D array-like
    if isinstance(texts, pd.DataFrame):
        texts = texts.iloc[:, 0]
    features_list = [extract_stylistic_features(str(t)) for t in texts]
    # Return as numpy array for better compatibility with hstack
    import numpy as np
    return np.array(
        [[f[name] for name in LEGACY_STYLISTIC_FEATURE_ORDER] for f in features_list]
    )


def extract_keywords(processed_text: str, limit: int = 6) -> list[str]:
    token_counts = Counter(token for token in processed_text.split() if len(token) >= 2)
    return [token for token, _ in token_counts.most_common(limit)]


def get_risk_level(prediction: str, confidence: float) -> str:
    normalized_prediction = (prediction or "").lower()
    if normalized_prediction == "fake" and confidence >= 0.85:
        return "High"
    if confidence >= 0.7:
        return "Medium"
    return "Low"


def build_analysis_flags(
    original_text: str,
    processed_text: str,
    prediction: str,
    confidence: float,
    sentiment: Dict[str, Any],
) -> list[str]:
    flags: list[str] = []
    lowered_text = (original_text or "").lower()

    if confidence >= 0.85:
        flags.append("The classifier is highly confident in this result.")
    elif confidence >= 0.7:
        flags.append("The classifier confidence is moderate, so this result looks fairly stable.")
    else:
        flags.append("The classifier confidence is limited, so manual fact-checking is recommended.")

    if prediction.lower() == "fake":
        flags.append("The language pattern is closer to samples the model learned as misleading or fabricated.")
    else:
        flags.append("The language pattern is closer to samples the model learned as legitimate reporting.")

    if "!" in original_text or "shocking" in lowered_text or "breaking" in lowered_text:
        flags.append("Emotionally charged wording was detected, which often deserves extra scrutiny.")

    if sentiment.get("label") == "Negative":
        flags.append("The text carries a negative tone, which can amplify sensational framing.")

    if len(processed_text.split()) < 25:
        flags.append("The submitted content is short, which gives the model less evidence to work with.")

    if prediction.lower() == "fake" or confidence < 0.7:
        flags.append("Action recommended: Use our 'Verify with External Sources' tool for cross-referencing.")

    return flags[:5]


def get_sentiment(text: str) -> Dict[str, Any]:
    blob = TextBlob(text)
    sentiment = blob.sentiment
    return {
        "polarity": round(sentiment.polarity, 2),
        "subjectivity": round(sentiment.subjectivity, 2),
        "label": "Positive" if sentiment.polarity > 0 else "Negative" if sentiment.polarity < 0 else "Neutral"
    }


def scrape_url(url: str) -> str:
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, "html.parser")
        
        # Remove script and style elements
        for script in soup(["script", "style"]):
            script.extract()
            
        paragraphs = soup.find_all("p")
        text = " ".join([p.get_text() for p in paragraphs])
        return text.strip()
    except Exception as e:
        raise ValueError(f"Failed to scrape URL: {str(e)}")


def save_model_bundle(bundle: Dict[str, Any], artifact_path: str) -> None:
    os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
    with open(artifact_path, "wb") as artifact_file:
        pickle.dump(bundle, artifact_file)


def _force_single_threaded(model: Any, visited: set[int] | None = None) -> None:
    if visited is None:
        visited = set()

    if model is None:
        return

    model_id = id(model)
    if model_id in visited:
        return
    visited.add(model_id)

    if hasattr(model, "n_jobs"):
        try:
            setattr(model, "n_jobs", 1)
        except Exception:
            pass

    get_params = getattr(model, "get_params", None)
    if callable(get_params):
        try:
            for value in get_params(deep=False).values():
                if hasattr(value, "get_params") or hasattr(value, "n_jobs"):
                    _force_single_threaded(value, visited)
        except Exception:
            pass

    for attr_name in ("steps", "transformer_list", "estimators", "estimators_", "named_steps"):
        attr_value = getattr(model, attr_name, None)
        if isinstance(attr_value, dict):
            for value in attr_value.values():
                _force_single_threaded(value, visited)
        elif isinstance(attr_value, list):
            for item in attr_value:
                if isinstance(item, tuple) and len(item) >= 2:
                    _force_single_threaded(item[1], visited)
                else:
                    _force_single_threaded(item, visited)


def load_model_bundle(artifact_path: str) -> Dict[str, Any]:
    if not os.path.exists(artifact_path):
        raise FileNotFoundError(
            f"Model artifact not found at '{artifact_path}'. Run model/train_model.py first."
        )

    with open(artifact_path, "rb") as artifact_file:
        bundle = pickle.load(artifact_file)

    if isinstance(bundle, dict):
        _force_single_threaded(bundle.get("model"))

    return bundle



DEFAULT_ARTIFACT_PATH = Path(__file__).resolve().parents[1] / "artifacts" / "fake_news_model.pkl"


def predict_news(
    text: str,
    model_bundle: Dict[str, Any] | None = None,
    artifact_path: str | None = None,
) -> Dict[str, Any]:
    if not text or not text.strip():
        raise ValueError("Input text must not be empty.")

    is_url_input = text.startswith(("http://", "https://"))

    if is_url_input:
        text = scrape_url(text)
        if not text:
            raise ValueError("No text content found at the provided URL.")

    bundle = model_bundle or load_model_bundle(artifact_path or str(DEFAULT_ARTIFACT_PATH))
    model = bundle["model"]
    is_pipeline = bundle.get("is_pipeline", False)

    processed_text = preprocess_text(text)

    if is_pipeline:
        # The sophisticated model is a full pipeline that expects a 1D iterable
        input_data = pd.Series([text])
        prediction = model.predict(input_data)[0]
        
        try:
            if hasattr(model, "predict_proba"):
                probabilities = model.predict_proba(input_data)[0]
                confidence = float(probabilities.max())
                
                # Heuristic: If confidence is low and it's a short input,
                # we perform a "sanity check" using stylistic markers.
                if confidence < 0.65 and len(text.split()) < 15:
                    styles = extract_stylistic_features(text)
                    # If it's very neutral stylistically, lean towards Real for low confidence
                    if styles['sensational_word_count'] == 0 and styles['exclamation_density'] == 0:
                        classes = list(model.classes_)
                        if "Real" in classes:
                            real_idx = classes.index("Real")
                            prediction = "Real"
                            confidence = float(probabilities[real_idx])
            else:
                confidence = 0.0
        except Exception as e:
            print(f"Confidence calculation error: {e}")
            confidence = 0.0
    else:
        # Fallback for old vectorizer-only models
        vectorizer = bundle.get("vectorizer")
        features = vectorizer.transform([processed_text])
        prediction = model.predict(features)[0]

        if hasattr(model, "predict_proba"):
            try:
                probabilities = model.predict_proba(features)[0]
                confidence = float(probabilities.max())
            except Exception:
                confidence = 0.0
        elif hasattr(model, "decision_function"):
            decision = model.decision_function(features)[0]
            import numpy as np
            confidence = float(1 / (1 + np.exp(-abs(decision))))
        else:
            confidence = 0.0

    sentiment = get_sentiment(text)
    keywords = extract_keywords(processed_text)
    risk_level = get_risk_level(str(prediction), confidence)

    return {
        "prediction": str(prediction),
        "confidence": round(confidence, 4),
        "sentiment": sentiment,
        "content_preview": text[:200] + "..." if len(text) > 200 else text,
        "risk_level": risk_level,
        "analysis_flags": build_analysis_flags(
            original_text=text,
            processed_text=processed_text,
            prediction=str(prediction),
            confidence=confidence,
            sentiment=sentiment,
        ),
        "keywords": keywords,
        "word_count": len([token for token in text.split() if token.strip()]),
        "input_type": "url" if is_url_input else "text",
    }
