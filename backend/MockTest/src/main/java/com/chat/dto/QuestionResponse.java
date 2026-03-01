
package com.chat.dto;

import java.util.List;

public class QuestionResponse {

    private Long id;
    private String question;
    private List<String> options;
    private int correct;
    private Long topicId;

    public QuestionResponse(
            Long id,
            String question,
            List<String> options,
            int correct,
            Long topicId
    ) {
        this.id = id;
        this.question = question;
        this.options = options;
        this.correct = correct;
        this.topicId = topicId;
    }

    // ✅ GETTERS (REQUIRED)

    public Long getId() {
        return id;
    }

    public String getQuestion() {
        return question;
    }

    public List<String> getOptions() {
        return options;
    }

    public int getCorrect() {
        return correct;
    }

    public Long getTopicId() {
        return topicId;
    }
}
