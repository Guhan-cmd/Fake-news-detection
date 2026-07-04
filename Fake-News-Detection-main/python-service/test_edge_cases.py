import sys
import os
from pathlib import Path
import pandas as pd

# Add python-service to path
service_path = Path(r"c:\Users\HP\Downloads\fake news\fake news\python-service")
sys.path.append(str(service_path))

from model.model_utils import predict_news, load_model_bundle

def main():
    artifact = service_path / "artifacts" / "fake_news_model.pkl"
    try:
        bundle = load_model_bundle(str(artifact))
        print(f"Testing with 'a':")
        res = predict_news("a", bundle)
        print(f"Prediction: {res['prediction']}")
        print(f"Confidence: {res['confidence']}")
        
        print(f"\nTesting with a very short real-sounding sentence:")
        res = predict_news("The sun rises in the east every morning.", bundle)
        print(f"Prediction: {res['prediction']}")
        print(f"Confidence: {res['confidence']}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
