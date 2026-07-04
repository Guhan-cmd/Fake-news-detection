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
        
        test_suite = {
            "Long Professional Real News": """
                The European Central Bank has released its quarterly economic outlook, projecting a moderate recovery in the Eurozone. 
                According to the report, inflation is expected to stabilize near the 2% target by early next year, driven by falling energy costs 
                and a rebound in consumer spending. Analysts at the bank noted that while geopolitical risks remain, the labor market remains 
                resilient with record-low unemployment rates in several member states.
            """,
            "Subtle Fake News": """
                SECRET LEAK: Documents from the hidden database of the World Wealth Forum prove that a new digital currency will be forced 
                upon all citizens by the end of this month. This mandatory update will erase all existing savings accounts to reset the global 
                economy. THE MEDIA IS SILENT ABOUT THIS. Share before it's taken down!
            """,
            "Short Local Real News": "The city council voted 5-2 to approve the construction of a new park on 4th Street.",
            "Neutral Fact": "Water is composed of two hydrogen atoms and one oxygen atom.",
            "Standard Political News": "The Senate passed a bipartisan infrastructure bill today with a vote of 67-32, sending it to the President's desk."
        }
        
        print(f"{'Test Case':<30} | {'Prediction':<10} | {'Confidence':<10}")
        print("-" * 55)
        
        for name, text in test_suite.items():
            res = predict_news(text, bundle)
            print(f"{name:<30} | {res['prediction']:<10} | {res['confidence']:<10.4f}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
