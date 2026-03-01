package com.chat.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
public class ExamAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Long topicId;

    private int total;
    private int correct;
    private int wrong;
    private double scorePercent;

    private LocalDateTime attemptedAt;
    
    @Column(columnDefinition = "TEXT")
    private String aiRecommendation;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Long getUserId() {
		return userId;
	}

	public void setUserId(Long userId) {
		this.userId = userId;
	}

	public Long getTopicId() {
		return topicId;
	}

	public void setTopicId(Long topicId) {
		this.topicId = topicId;
	}

	public int getTotal() {
		return total;
	}

	public void setTotal(int total) {
		this.total = total;
	}

	public int getCorrect() {
		return correct;
	}

	public void setCorrect(int correct) {
		this.correct = correct;
	}

	public int getWrong() {
		return wrong;
	}

	public void setWrong(int wrong) {
		this.wrong = wrong;
	}

	public double getScorePercent() {
		return scorePercent;
	}

	public void setScorePercent(double scorePercent) {
		this.scorePercent = scorePercent;
	}

	public LocalDateTime getAttemptedAt() {
		return attemptedAt;
	}

	public void setAttemptedAt(LocalDateTime attemptedAt) {
		this.attemptedAt = attemptedAt;
	}

	public String getAiRecommendation() {
		return aiRecommendation;
	}

	public void setAiRecommendation(String aiRecommendation) {
		this.aiRecommendation = aiRecommendation;
	}


}
