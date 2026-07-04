import sys
import os
from pathlib import Path

# Add python-service to path
service_path = Path(r"c:\Users\HP\Downloads\fake news\fake news\python-service")
sys.path.append(str(service_path))

from model.model_utils import predict_news, load_model_bundle

def main():
    artifact = service_path / "artifacts" / "fake_news_model.pkl"
    print(f"Loading model from {artifact}")
    try:
        bundle = load_model_bundle(str(artifact))
        print(f"Accuracy: {bundle.get('accuracy')}")
        print(f"Is Pipeline: {bundle.get('is_pipeline')}")
        
        test_cases = [
            "Breaking news: The President of the United States just announced a new peace treaty with the intergalactic alliance.",
            "Local mayor opens new public library in downtown city center today.",
            "SHOCKING: You won't believe what happened when this man ate 100 apples in 1 hour!"
        ]
        
        for t in test_cases:
            res = predict_news(t, bundle)
            print(f"\nText: {t[:50]}...")
            print(f"Prediction: {res['prediction']}")
            print(f"Confidence: {res['confidence']}")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
