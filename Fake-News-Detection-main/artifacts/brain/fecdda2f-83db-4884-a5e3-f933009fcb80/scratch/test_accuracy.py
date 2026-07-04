import sys
from pathlib import Path

# Add python-service/model to path so 'model_utils' matches the training environment
sys.path.append(str(Path.cwd() / "python-service" / "model"))

from model_utils import predict_news, load_model_bundle

def test_model():
    print("Testing Model Predictions...")
    test_cases = [
        "The moon is made of green cheese and NASA has been hiding it for decades!", # Obvious Fake
        "Scientists discover new species of deep-sea jellyfish in the Pacific Ocean.", # Likely Real
        "BREAKING: SHOCKING truth about the secret government project exposed!!!", # Clickbait Fake
        "Local man wins marathon after training for only two weeks.", # Neutral Real/Fake
    ]

    for text in test_cases:
        try:
            result = predict_news(text)
            print(f"\nText: {text}")
            print(f"Prediction: {result['prediction']} (Confidence: {result['confidence']})")
            print(f"Risk Level: {result['risk_level']}")
            print(f"Flags: {result['analysis_flags']}")
        except Exception as e:
            print(f"Error testing '{text}': {e}")

if __name__ == "__main__":
    test_model()
