package com.fakenews.detector.service;

import com.fakenews.detector.dto.PredictionResponse;
import com.fakenews.detector.dto.DashboardStatsResponse;
import com.fakenews.detector.exception.ExternalServiceException;
import com.fakenews.detector.entity.NewsHistory;
import com.fakenews.detector.repository.NewsHistoryRepository;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
@Service
public class FakeNewsService {

    private final RestTemplate restTemplate;
    private final String flaskApiBaseUrl;
    private final NewsHistoryRepository historyRepository;

    public FakeNewsService(
        RestTemplate restTemplate,
        @Value("${flask.api.base-url}") String flaskApiBaseUrl,
        NewsHistoryRepository historyRepository
    ) {
        this.restTemplate = restTemplate;
        this.flaskApiBaseUrl = flaskApiBaseUrl;
        this.historyRepository = historyRepository;
    }

    public PredictionResponse analyzeNews(String text) {
        if (text == null || text.trim().isEmpty()) {
            throw new IllegalArgumentException("Input text must not be empty.");
        }

        String endpoint = flaskApiBaseUrl + "/predict";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, String>> requestEntity = new HttpEntity<>(
            Map.of("text", text.trim()),
            headers
        );

        try {
            ResponseEntity<PredictionResponse> response = restTemplate.postForEntity(
                endpoint,
                requestEntity,
                PredictionResponse.class
            );

            PredictionResponse body = response.getBody();
            if (!response.getStatusCode().is2xxSuccessful() || body == null) {
                throw new ExternalServiceException("Flask API returned an invalid response.");
            }

            NewsHistory history = NewsHistory.builder()
                .content(body.content_preview() != null ? body.content_preview() : text)
                .prediction(body.prediction())
                .confidence(body.confidence())
                .category(body.risk_level())
                .sentimentPolarity((Double) body.sentiment().get("polarity"))
                .sentimentLabel((String) body.sentiment().get("label"))
                .build();
            historyRepository.save(history);

            return body;
        } catch (RestClientException ex) {
            throw new ExternalServiceException("Unable to reach the Flask prediction service.", ex);
        }
    }

    public List<NewsHistory> getHistory() {
        return historyRepository.findAllByOrderByCreatedAtDesc();
    }

    public void saveFeedback(Long historyId, Integer vote) {
        Optional<NewsHistory> historyOpt = historyRepository.findById(historyId);
        if (historyOpt.isPresent()) {
            NewsHistory history = historyOpt.get();
            history.setUserVote(vote);
            historyRepository.save(history);
        }
    }

    public List<PredictionResponse> analyzeBatch(List<String> texts) {
        if (texts == null || texts.isEmpty()) {
            throw new IllegalArgumentException("At least one text item is required.");
        }

        List<PredictionResponse> responses = new ArrayList<>();
        for (String text : texts) {
            if (text != null && !text.trim().isEmpty()) {
                responses.add(analyzeNews(text));
            }
        }

        if (responses.isEmpty()) {
            throw new IllegalArgumentException("No valid text items were provided.");
        }

        return responses;
    }

    public DashboardStatsResponse getDashboardStats() {
        List<NewsHistory> history = historyRepository.findAllByOrderByCreatedAtDesc();
        long totalAnalyses = history.size();
        long fakeCount = history.stream()
            .filter(item -> "fake".equalsIgnoreCase(item.getPrediction()))
            .count();
        long realCount = history.stream()
            .filter(item -> "real".equalsIgnoreCase(item.getPrediction()))
            .count();
        double averageConfidence = history.stream()
            .map(NewsHistory::getConfidence)
            .filter(value -> value != null)
            .mapToDouble(Double::doubleValue)
            .average()
            .orElse(0.0);

        String mostCommonSentiment = history.stream()
            .map(NewsHistory::getSentimentLabel)
            .filter(label -> label != null && !label.isBlank())
            .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
            .entrySet()
            .stream()
            .max(Map.Entry.comparingByValue())
            .map(Map.Entry::getKey)
            .orElse("No data");

        List<String> topKeywords = history.stream()
            .map(NewsHistory::getContent)
            .filter(content -> content != null && !content.isBlank())
            .flatMap(content -> Arrays.stream(content.toLowerCase().split("\\W+")))
            .filter(token -> token.length() > 4)
            .filter(token -> !List.of("about", "their", "there", "which", "would", "could").contains(token))
            .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
            .entrySet()
            .stream()
            .sorted(Map.Entry.<String, Long>comparingByValue(Comparator.reverseOrder()))
            .limit(6)
            .map(Map.Entry::getKey)
            .toList();

        List<Map<String, Object>> recentActivity = history.stream()
            .limit(5)
            .map(item -> {
                Map<String, Object> activity = new LinkedHashMap<>();
                activity.put("content", item.getContent());
                activity.put("prediction", item.getPrediction());
                activity.put("confidence", item.getConfidence());
                activity.put("createdAt", item.getCreatedAt());
                return activity;
            })
            .toList();

        return new DashboardStatsResponse(
            totalAnalyses,
            fakeCount,
            realCount,
            averageConfidence,
            mostCommonSentiment,
            topKeywords,
            recentActivity
        );
    }

    public void deleteHistory(Long id) {
        historyRepository.deleteById(id);
    }
}
