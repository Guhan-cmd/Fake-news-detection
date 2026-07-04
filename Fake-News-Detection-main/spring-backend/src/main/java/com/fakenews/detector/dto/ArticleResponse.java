package com.fakenews.detector.dto;

public record ArticleResponse(
    String title,
    String description,
    String url,
    String source,
    String imageUrl,
    String publishedAt
) {
}

