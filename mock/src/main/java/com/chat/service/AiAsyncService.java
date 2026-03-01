package com.chat.service;

import java.util.Map;

import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.chat.dto.TopicMistakeDetail;
import com.chat.entity.ExamAttempt;
import com.chat.repo.ExamAttemptRepository;

@Service
public class AiAsyncService {

    private final AiRecommendationService aiService;
    private final ExamAttemptRepository attemptRepo;

    public AiAsyncService(
            AiRecommendationService aiService,
            ExamAttemptRepository attemptRepo
    ) {
        this.aiService = aiService;
        this.attemptRepo = attemptRepo;
    }

    
    @Async
    public void generateAiInBackground(
            Long attemptId,
            Map<String, Map<String, TopicMistakeDetail>> mistakes
    ) {
        System.out.println(" AI CALLED FOR ATTEMPT: " + attemptId);

        String aiText = aiService.generateRecommendation(mistakes);

        System.out.println(" AI RESPONSE: " + aiText);

        ExamAttempt attempt = attemptRepo.findById(attemptId).orElseThrow();

        //  THIS LINE IS THE KEY
        attempt.setAiRecommendation(aiText);

        attemptRepo.save(attempt);
    }


}
