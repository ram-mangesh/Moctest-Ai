package com.chat.controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.chat.dto.AttemptHistoryResponse;
import com.chat.dto.TopicMistakeDetail;
import com.chat.entity.ExamAttempt;
import com.chat.entity.Question;
import com.chat.entity.RealExamSession;
import com.chat.entity.ResultResponse;
import com.chat.entity.SubmitRequest;
import com.chat.entity.User;
import com.chat.repo.ExamAttemptRepository;
import com.chat.repo.ExamRepository;
import com.chat.repo.QuestionRepository;
import com.chat.repo.RealExamSessionRepository;
import com.chat.repo.Userrepo;
import com.chat.security.JwtUtil;
import com.chat.service.AiAsyncService;
import com.chat.service.AiRecommendationService;
import com.chat.service.TestEvaluationService;

@RestController
@RequestMapping("/api/user/test")
public class TestController {

    private final QuestionRepository questionRepo;
    private final ExamAttemptRepository attemptRepo;
    private final TestEvaluationService evaluationService;
    private final AiRecommendationService aiService;
    private final AiAsyncService aiAsyncService;
    private final JwtUtil jwtUtil;
    private final Userrepo userRepo;
    private final RealExamSessionRepository realExamSessionRepo;
    private final   ExamRepository examRepo;

    public TestController(
            QuestionRepository questionRepo,
            ExamAttemptRepository attemptRepo,
            TestEvaluationService evaluationService,
            AiRecommendationService aiService,
            JwtUtil jwtUtil,
            Userrepo userRepo,
            AiAsyncService aiAsyncService,
            RealExamSessionRepository realExamSessionRepo,
            ExamRepository examRepo          
    ) {
        this.questionRepo = questionRepo;
        this.attemptRepo = attemptRepo;
        this.evaluationService = evaluationService;
        this.aiService = aiService;
        this.jwtUtil = jwtUtil;
        this.userRepo = userRepo;
        this.aiAsyncService =aiAsyncService;
        this.realExamSessionRepo =realExamSessionRepo;
        this.examRepo=examRepo;
    }


    // SUBMIT TEST 
@PostMapping("/submit")
public ResultResponse submitTest(
        @RequestParam Long topicId,
        @RequestBody SubmitRequest request,
        @RequestHeader("Authorization") String authHeader
) {

    String token = authHeader.replace("Bearer ", "");
    String email = jwtUtil.extractEmail(token);

    User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    List<Question> questions = questionRepo.findByTopicId(topicId);
    if (questions.isEmpty()) {
        throw new RuntimeException("No questions found");
    }

    Map<String, Map<String, TopicMistakeDetail>> mistakes =
            evaluationService.analyzeMistakes(
                    questions,
                    request.getAnswers()
            );

    int totalMistakes = mistakes.values().stream()
            .flatMap(m -> m.values().stream())
            .mapToInt(TopicMistakeDetail::getCount)
            .sum();

    // BUILD WEAK TOPICS
    List<String> weakTopics = new ArrayList<>();
    mistakes.forEach((subject, topicMap) ->
        topicMap.forEach((topic, detail) -> {
            if (detail.getWrongQuestions() != null && !detail.getWrongQuestions().isEmpty()) {
                weakTopics.add(
                    subject + " - " + topic +
                    " (Wrong Qs: " + detail.getWrongQuestions() + ")"
                );
            }
        })
    );

    // SAVE ATTEMPT
    ExamAttempt attempt = new ExamAttempt();
    attempt.setUserId(user.getId());
    attempt.setTopicId(topicId);
    attempt.setTotal(questions.size());
    attempt.setCorrect(questions.size() - totalMistakes);
    attempt.setWrong(totalMistakes);
    attempt.setScorePercent(
            (attempt.getCorrect() * 100.0) / questions.size()
    );
    attempt.setAttemptedAt(LocalDateTime.now());
    attemptRepo.save(attempt);

    // ASYNC AI
    aiAsyncService.generateAiInBackground(attempt.getId(), mistakes);

    // RESPONSE (FAST)
    ResultResponse result = new ResultResponse();
    result.setTotal(questions.size());
    result.setWrong(totalMistakes);
    result.setCorrect(questions.size() - totalMistakes);
    result.setWeakTopics(weakTopics);
    result.setAttemptId(attempt.getId());
    result.setAiRecommendation("AI is generating recommendations...");

    return result;
}

//get the response of ai
@GetMapping("/ai-result")
public Map<String, String> getAiResult(@RequestParam Long attemptId) {
    ExamAttempt attempt = attemptRepo.findById(attemptId)
            .orElseThrow(() -> new RuntimeException("Attempt not found"));

    return Map.of(
        "aiRecommendation",
        attempt.getAiRecommendation() // ✅ null if not ready
    );
}



    // HISTORY
   @GetMapping("/attempts")
public List<AttemptHistoryResponse> getAttempts(
        @RequestHeader("Authorization") String authHeader
) {
    String token = authHeader.replace("Bearer ", "");
    String email = jwtUtil.extractEmail(token);

    User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    List<AttemptHistoryResponse> response = new ArrayList<>();

    /* ---------------- SOLO HISTORY (EXISTING) ---------------- */
    attemptRepo.findByUserIdOrderByAttemptedAtAsc(user.getId())
        .forEach(a -> {
            questionRepo.findByTopicId(a.getTopicId())
                .stream()
                .findFirst()
                .ifPresent(q -> {
                    response.add(
                        new AttemptHistoryResponse(
                            q.getTopic().getSubject().getExam().getName(),
                            q.getTopic().getSubject().getName(),
                            q.getTopic().getName(),
                            a.getTotal(),
                            a.getCorrect(),
                            a.getWrong(),
                            a.getScorePercent(),
                            a.getAttemptedAt()
                        )
                    );
                });
        });

    /* ---------------- REAL EXAM HISTORY (NEW) ---------------- */
    realExamSessionRepo
        .findByUserIdAndStatus(user.getId(), RealExamSession.Status.COMPLETED)
        .forEach(s -> {

            String examName =
                examRepo.findById(s.getExamId())
                        .map(e -> e.getName())
                        .orElse("Exam");

            response.add(
                new AttemptHistoryResponse(
                    examName,
                    "—",               // subject not applicable
                    "Real Exam",        // topic placeholder
                    s.getTotal(),
                    s.getCorrect(),
                    s.getWrong(),
                    s.getScorePercent(),
                    s.getStartedAt()
                )
            );
        });

    return response;
}}