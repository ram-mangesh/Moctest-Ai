package com.chat.service;

import java.util.Map;
import java.util.StringJoiner;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import com.chat.dto.TopicMistakeDetail;

@Service
public class AiRecommendationService {

    private final ChatClient chatClient;

    public AiRecommendationService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public String generateRecommendation(
            Map<String, Map<String, TopicMistakeDetail>> mistakes
    ) {

        if (mistakes == null || mistakes.isEmpty() || !hasMistakes(mistakes)) {
            return fallback();
        }

        // Build subject list
        StringJoiner subjects = new StringJoiner(", ");
        mistakes.keySet().forEach(subjects::add);

        // Build student data ONLY (no rules, no explanation)
        StringBuilder studentData = new StringBuilder();
        mistakes.forEach((subject, topics) -> {
            topics.forEach((topic, detail) -> {
                if (detail.getWrongQuestions() != null &&
                    !detail.getWrongQuestions().isEmpty()) {

                    studentData.append(subject)
                               .append(" | ")
                               .append(topic)
                               .append(" | ")
                               .append(detail.getWrongQuestions().size())
                               .append("\n");
                }
            });
        });

        // SYSTEM MESSAGE (behavior only)
        String systemPrompt = """
You are an EXAM PREPARATION MENTOR.

Rules:
- Give ONLY recommendations
- Never explain rules or tasks
- Never repeat the input
- Use simple student language
- Answer point-wise (each point on new line)
- Mention subject and topic clearly
- Suggest 20–30 practice questions daily
- Suggest near-term mock tests
- No markdown
- No code
""";

        // USER MESSAGE (data only)
        String userPrompt = studentData.toString();

        try {
            return chatClient.prompt()
                    .system(systemPrompt)
                    .user(userPrompt)
                    .call()
                    .content();
        } catch (Exception e) {
            return fallback();
        }
    }

    private boolean hasMistakes(Map<String, Map<String, TopicMistakeDetail>> data) {
        return data.values().stream()
                .flatMap(m -> m.values().stream())
                .anyMatch(d ->
                        d.getWrongQuestions() != null &&
                        !d.getWrongQuestions().isEmpty()
                );
    }

    private String fallback() {
        return """
No major weak topics detected.

Daily Plan:
- Practice 20 questions daily.

Mock Test:
- Take one mock test after 7 days.
""";
    }
}
