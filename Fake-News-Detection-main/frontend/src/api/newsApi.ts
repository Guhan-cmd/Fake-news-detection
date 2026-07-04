import axios from 'axios';
import type {
  AnalyzedLiveNewsArticle,
  DashboardStats,
  LiveNewsArticle,
  NewsHistory,
  PredictionResult,
} from '../types';

const API_BASE_URL = 'http://localhost:8080/api/news';
const FLASK_API_BASE_URL = 'http://localhost:5000';

export const analyzeNews = async (text: string): Promise<PredictionResult> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, { text });
    return response.data;
  } catch (springError) {
    const response = await axios.post(`${FLASK_API_BASE_URL}/predict`, { text });
    return response.data;
  }
};

export const fetchHistory = async (): Promise<NewsHistory[]> => {
  const response = await axios.get(`${API_BASE_URL}/history`);
  return response.data;
};

export const fetchLiveNews = async (): Promise<{ articles: LiveNewsArticle[] }> => {
  const response = await axios.get(`${API_BASE_URL}/live`);
  return response.data;
};

export const fetchAnalyzedLiveNews = async (): Promise<{ articles: AnalyzedLiveNewsArticle[] }> => {
  const response = await axios.get(`${API_BASE_URL}/live/analyzed`);
  return response.data;
};

export const fetchDashboardStats = async (): Promise<DashboardStats> => {
  const response = await axios.get(`${API_BASE_URL}/dashboard`);
  return response.data;
};

export const submitFeedback = async (id: number, vote: number): Promise<void> => {
  await axios.post(`${API_BASE_URL}/history/${id}/vote`, { vote });
};

export const deleteHistoryEntry = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/history/${id}`);
};
