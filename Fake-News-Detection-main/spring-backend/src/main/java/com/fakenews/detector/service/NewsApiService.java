package com.fakenews.detector.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.List;
import java.util.ArrayList;

import com.fakenews.detector.dto.PredictionResponse;

@Service
public class NewsApiService {

    private final RestTemplate restTemplate;
    private final FakeNewsService fakeNewsService;
    
    @Value("${news.api.key}")
    private String apiKey;

    private static final String NEWS_API_URL = "https://newsapi.org/v2/top-headlines?country=us&apiKey=";

    public NewsApiService(RestTemplate restTemplate, FakeNewsService fakeNewsService) {
        this.restTemplate = restTemplate;
        this.fakeNewsService = fakeNewsService;
    }

    public Map<String, Object> getLiveNews() {
        String url = NEWS_API_URL + apiKey;
        try {
            org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
            headers.set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36");
            org.springframework.http.HttpEntity<String> entity = new org.springframework.http.HttpEntity<>(headers);
            
            org.springframework.http.ResponseEntity<Map> response = restTemplate.exchange(url, org.springframework.http.HttpMethod.GET, entity, Map.class);
            return response.getBody();
        } catch (Exception e) {
            System.err.println("NewsAPI Error: " + e.getMessage());
            return Map.of("error", "Failed to fetch live news. Please verify your NewsAPI key if the problem persists: " + e.getMessage());
        }
    }

    public Map<String, Object> getAnalyzedLiveNews() {
        Map<String, Object> liveNews = getLiveNews();
        Object rawArticles = liveNews.get("articles");
        if (!(rawArticles instanceof List<?> articles)) {
            return liveNews;
        }

        List<Map<String, Object>> analyzedArticles = new ArrayList<>();
        for (Object articleObject : articles.stream().limit(6).toList()) {
            if (!(articleObject instanceof Map<?, ?> rawArticle)) {
                continue;
            }

            String title = rawArticle.get("title") instanceof String value ? value : "";
            String description = rawArticle.get("description") instanceof String value ? value : "";
            String textToAnalyze = (title + ". " + description).trim();

            if (textToAnalyze.isBlank()) {
                continue;
            }

            PredictionResponse analysis = null;
            try {
                analysis = fakeNewsService.analyzeNews(textToAnalyze);
            } catch (Exception e) {
                System.err.println("Analysis error for article '" + title + "': " + e.getMessage());
                // Continue without analysis for this specific article
            }

            Map<String, Object> articlePayload = new LinkedHashMap<>();
            articlePayload.put("title", title);
            articlePayload.put("description", description);
            articlePayload.put("url", rawArticle.get("url"));
            articlePayload.put("urlToImage", rawArticle.get("urlToImage"));
            articlePayload.put("publishedAt", rawArticle.get("publishedAt"));
            articlePayload.put("source", rawArticle.get("source"));
            articlePayload.put("analysis", analysis);
            analyzedArticles.add(articlePayload);
        }

        return Map.of(
            "status", liveNews.getOrDefault("status", "ok"),
            "totalResults", liveNews.getOrDefault("totalResults", analyzedArticles.size()),
            "articles", analyzedArticles
        );
    }
}
