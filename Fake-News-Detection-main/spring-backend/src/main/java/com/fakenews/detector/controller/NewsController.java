package com.fakenews.detector.controller;

import com.fakenews.detector.dto.BatchAnalyzeRequest;
import com.fakenews.detector.dto.DashboardStatsResponse;
import com.fakenews.detector.dto.PredictionResponse;
import com.fakenews.detector.entity.NewsHistory;
import jakarta.validation.Valid;
import com.fakenews.detector.service.FakeNewsService;
import com.fakenews.detector.service.NewsApiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/news")
@CrossOrigin(origins = "*") // For development
public class NewsController {

    private final FakeNewsService fakeNewsService;
    private final NewsApiService newsApiService;

    public NewsController(FakeNewsService fakeNewsService, NewsApiService newsApiService) {
        this.fakeNewsService = fakeNewsService;
        this.newsApiService = newsApiService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<PredictionResponse> analyze(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        return ResponseEntity.ok(fakeNewsService.analyzeNews(text));
    }

    @PostMapping("/analyze-batch")
    public ResponseEntity<List<PredictionResponse>> analyzeBatch(@Valid @RequestBody BatchAnalyzeRequest request) {
        return ResponseEntity.ok(fakeNewsService.analyzeBatch(request.texts()));
    }

    @GetMapping("/live")
    public ResponseEntity<Map<String, Object>> getLiveNews() {
        return ResponseEntity.ok(newsApiService.getLiveNews());
    }

    @GetMapping("/live/analyzed")
    public ResponseEntity<Map<String, Object>> getAnalyzedLiveNews() {
        return ResponseEntity.ok(newsApiService.getAnalyzedLiveNews());
    }

    @GetMapping("/history")
    public ResponseEntity<List<NewsHistory>> getHistory() {
        return ResponseEntity.ok(fakeNewsService.getHistory());
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsResponse> getDashboardStats() {
        return ResponseEntity.ok(fakeNewsService.getDashboardStats());
    }

    @PostMapping("/history/{id}/vote")
    public ResponseEntity<Void> vote(@PathVariable Long id, @RequestBody Map<String, Integer> request) {
        Integer vote = request.get("vote");
        fakeNewsService.saveFeedback(id, vote);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/history/{id}")
    public ResponseEntity<Void> deleteHistory(@PathVariable Long id) {
        fakeNewsService.deleteHistory(id);
        return ResponseEntity.ok().build();
    }
}
