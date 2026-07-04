package com.fakenews.detector.repository;

import com.fakenews.detector.entity.NewsHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NewsHistoryRepository extends JpaRepository<NewsHistory, Long> {
    List<NewsHistory> findAllByOrderByCreatedAtDesc();
}
