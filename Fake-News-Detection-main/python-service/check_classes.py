import sys
import os
from pathlib import Path
import pandas as pd

# Add python-service to path
service_path = Path(r"c:\Users\HP\Downloads\fake news\fake news\python-service")
sys.path.append(str(service_path))

from model.model_utils import load_model_bundle

def main():
    artifact = service_path / "artifacts" / "fake_news_model.pkl"
    try:
        bundle = load_model_bundle(str(artifact))
        model = bundle['model']
        is_pipeline = bundle.get('is_pipeline')
        
        print(f"Is Pipeline: {is_pipeline}")
        if is_pipeline:
            # model is a Pipeline
            clf = model.named_steps['clf']
            print(f"Classifier: {type(clf)}")
            print(f"Classes: {clf.classes_}")
            
            # Test with a very obviously real-world looking long text
            real_text = """
            The city of New York has announced a new initiative to improve public transportation by adding fifty new electric buses to the fleet. 
            The Metropolitan Transportation Authority stated that this move will help reduce carbon emissions and provide a more reliable service for commuters. 
            The initiative is part of a broader plan to modernize the city's infrastructure over the next decade.
            """
            input_data = pd.Series([real_text])
            pred = model.predict(input_data)[0]
            proba = model.predict_proba(input_data)[0]
            print(f"Real text prediction: {pred}")
            print(f"Proba: {proba}")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()
