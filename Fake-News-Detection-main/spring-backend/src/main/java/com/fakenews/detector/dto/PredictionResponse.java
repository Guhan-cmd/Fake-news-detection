package com.fakenews.detector.dto;

import java.util.Map;

public record PredictionResponse(
    String prediction,
    double confidence,
    Map<String, Object> sentiment,
    String content_preview,
    String risk_level,
    java.util.List<String> analysis_flags,
    java.util.List<String> keywords,
    int word_count,
    String input_type
) {
}
