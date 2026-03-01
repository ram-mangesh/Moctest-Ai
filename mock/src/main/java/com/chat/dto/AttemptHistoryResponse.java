package com.chat.dto;

import java.time.LocalDateTime;

public class AttemptHistoryResponse {

    private String exam;
    private String subject;
    private String topic;

    private int total;
    private int correct;
    private int wrong;
    private double scorePercent;

    private LocalDateTime attemptedAt;

    public AttemptHistoryResponse(
            String exam,
            String subject,
            String topic,
            int total,
            int correct,
            int wrong,
            double scorePercent,
            LocalDateTime attemptedAt
    ) {
        this.exam = exam;
        this.subject = subject;
        this.topic = topic;
        this.total = total;
        this.correct = correct;
        this.wrong = wrong;
        this.scorePercent = scorePercent;
        this.attemptedAt = attemptedAt;
    }

	public String getExam() {
		return exam;
	}

	public void setExam(String exam) {
		this.exam = exam;
	}

	public String getSubject() {
		return subject;
	}

	public void setSubject(String subject) {
		this.subject = subject;
	}

	public String getTopic() {
		return topic;
	}

	public void setTopic(String topic) {
		this.topic = topic;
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

    // getters
    
    
}
