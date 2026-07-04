from model.model_utils import predict_news, load_model_bundle
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
MODEL_ARTIFACT = BASE_DIR / "artifacts" / "fake_news_model.pkl"

def test():
    print(f"Loading model from {MODEL_ARTIFACT}")
    bundle = load_model_bundle(str(MODEL_ARTIFACT))
    print(f"Model Bundle Accuracy: {bundle.get('accuracy')}")
    print(f"Is Pipeline: {bundle.get('is_pipeline')}")

    test_samples = [
        "President signs new law to protect the environment and create green jobs.",
        "URGENT: SHOCKING TRUTH!! Aliens have landed in DC and are controlling the senate with magic crystals!!! CLICK NOW!"
    ]

    for sample in test_samples:
        print(f"\nTesting sample: {sample[:50]}...")
        try:
            result = predict_news(sample, bundle)
            print(f"Prediction: {result['prediction']}")
            print(f"Confidence: {result['confidence']}")
            print(f"Risk Level: {result['risk_level']}")
            print(f"Flags: {result['analysis_flags']}")
        except Exception as e:
            print(f"ERROR: {e}")

if __name__ == "__main__":
    test()
