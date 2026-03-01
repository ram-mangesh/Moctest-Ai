package com.chat.entity;

import java.util.Map;

import jakarta.persistence.Entity;


public class SubmitRequest {
	
    private Map<Long, Integer> answers;

	public Map<Long, Integer> getAnswers() {
		return answers;
	}

	public void setAnswers(Map<Long, Integer> answers) {
		this.answers = answers;
	}



}
