package com.fakenews.detector.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public record BatchAnalyzeRequest(
    @NotEmpty(message = "At least one text item is required.")
    List<String> texts
) {
}
