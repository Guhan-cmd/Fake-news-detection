export interface PredictionResult {
  prediction: string;
  confidence: number;
  sentiment: {
    polarity: number;
    subjectivity: number;
    label: string;
  };
  content_preview: string;
  risk_level: string;
  analysis_flags: string[];
  keywords: string[];
  word_count: number;
  input_type: string;
}

export interface NewsHistory {
  id: number;
  content: string;
  prediction: string;
  confidence: number;
  category?: string;
  sentimentPolarity: number;
  sentimentLabel: string;
  createdAt: string;
}

export interface DashboardStats {
  totalAnalyses: number;
  fakeCount: number;
  realCount: number;
  averageConfidence: number;
  mostCommonSentiment: string;
  topKeywords: string[];
  recentActivity: Array<{
    content: string;
    prediction: string;
    confidence: number;
    createdAt: string;
  }>;
}

export interface LiveNewsArticle {
  source: { name: string };
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
}

export interface AnalyzedLiveNewsArticle extends LiveNewsArticle {
  analysis: PredictionResult;
}
