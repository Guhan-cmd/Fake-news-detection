package com.fakenews.detector.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "news_history")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NewsHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")
    private String content;

    private String prediction;
    private Double confidence;
    private String category;
    
    private Double sentimentPolarity;
    private String sentimentLabel;

    private Integer userVote; // 1 for Agree, -1 for Disagree, 0 for Neutral

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
