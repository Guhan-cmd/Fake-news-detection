import pandas as pd
import nltk
from collections import Counter
from model.model_utils import preprocess_text
from nltk import pos_tag, word_tokenize

def analyze_pos():
    df = pd.read_csv('data/fake_or_real_news.csv')
    real_sample = df[df['label'] == 'REAL']['text'].head(100)
    fake_sample = df[df['label'] == 'FAKE']['text'].head(100)
    
    def get_pos_counts(texts):
        total_counts = Counter()
        for text in texts:
            tokens = word_tokenize(str(text))
            tags = pos_tag(tokens)
            total_counts.update([tag for _, tag in tags])
        return total_counts

    real_pos = get_pos_counts(real_sample)
    fake_pos = get_pos_counts(fake_sample)
    
    print("Real POS (Top 10):", real_pos.most_common(10))
    print("Fake POS (Top 10):", fake_pos.most_common(10))

if __name__ == "__main__":
    import nltk
    nltk.download('averaged_perceptron_tagger', quiet=True)
    nltk.download('averaged_perceptron_tagger_eng', quiet=True)
    analyze_pos()
