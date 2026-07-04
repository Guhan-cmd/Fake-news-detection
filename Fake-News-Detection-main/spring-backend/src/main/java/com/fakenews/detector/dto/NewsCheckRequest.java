package com.fakenews.detector.dto;

import jakarta.validation.constraints.NotBlank;

public record NewsCheckRequest(
    @NotBlank(message = "Text is required.")
    String text
) {
}

