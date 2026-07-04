package com.fakenews.detector.dto;

import java.util.List;
import java.util.Map;

public record DashboardStatsResponse(
    long totalAnalyses,
    long fakeCount,
    long realCount,
    double averageConfidence,
    String mostCommonSentiment,
    List<String> topKeywords,
    List<Map<String, Object>> recentActivity
) {
}
