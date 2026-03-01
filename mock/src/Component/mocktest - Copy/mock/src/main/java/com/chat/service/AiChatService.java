package com.chat.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import com.chat.entity.Subject;
import com.chat.repo.SubjectRepository;

@Service
public class AiChatService {

    private final ChatClient chatClient;
    private final SubjectRepository subjectRepo;

    public AiChatService(
            ChatClient.Builder builder,
            SubjectRepository subjectRepo
    ) {
        this.chatClient = builder.build();
        this.subjectRepo = subjectRepo;
    }

    public String chat(String userPrompt) {

        // 1️⃣ Extract exam name from user prompt
        String examName = extractExamName(userPrompt);

        if (examName.isEmpty()) {
            return "Please mention a valid exam name (SSC CGL, UPSC, NEET, JEE, GATE).";
        }

        // 2️⃣ Fetch subjects by exam name
        List<Subject> subjects =
                subjectRepo.findByExam_NameIgnoreCase(examName);

        if (subjects.isEmpty()) {
            return "I couldn’t find this exam in our system. Please check the exam name.";
        }

        // 3️⃣ Get examId (same for all subjects)
        Long examId = subjects.get(0).getExam().getId();

        // 4️⃣ Build subject list for AI
        String subjectList = subjects.stream()
                .map(Subject::getName)
                .collect(Collectors.joining(", "));

        // 5️⃣ AI Prompt
        String prompt = """
SYSTEM:
You are an EXAM PREPARATION MENTOR.

RULES:
- Answer point-wise (each point on new line)
- Use ONLY the subjects provided
- Give a clear study plan
- Suggest 20–30 questions per subject daily
- Suggest weekly mock tests
- NO markdown
- NO code

AVAILABLE SUBJECTS:
%s

USER:
%s
""".formatted(subjectList, userPrompt);

        try {
            String aiText = chatClient
                    .prompt(prompt)
                    .call()
                    .content();

            // Append examId marker for frontend routing
            return aiText + "\n\nEXAM_ID:" + examId;

        } catch (Exception e) {
            return "AI is temporarily unavailable. Please try again later.";
        }
    }

    // SIMPLE EXAM DETECTOR
    private String extractExamName(String prompt) {
        String p = prompt.toLowerCase();

        if (p.contains("ssc")) return "SSC CGL";
        if (p.contains("upsc")) return "UPSC";
        if (p.contains("neet")) return "NEET";
        if (p.contains("jee")) return "JEE";
        if (p.contains("gate")) return "GATE";

        return "";
    }
}
