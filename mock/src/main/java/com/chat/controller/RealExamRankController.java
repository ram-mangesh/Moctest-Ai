package com.chat.controller;

import java.time.Duration;
import java.util.*;
import org.springframework.web.bind.annotation.*;

import com.chat.dto.RealExamRankResponse;
import com.chat.entity.RealExamSession;
import com.chat.repo.RealExamSessionRepository;
import com.chat.repo.Userrepo;

@RestController
@RequestMapping("/api/real-exam")
public class RealExamRankController {

    private final RealExamSessionRepository sessionRepo;
    private final Userrepo userRepo;

    public RealExamRankController(
            RealExamSessionRepository sessionRepo,
            Userrepo userRepo
    ) {
        this.sessionRepo = sessionRepo;
        this.userRepo = userRepo;
    }

    /* ================= RANKING API ================= */
    @GetMapping("/ranking")
    public List<RealExamRankResponse> getRanking(
            @RequestParam Long examId
    ) {
        List<RealExamSession> sessions =
                sessionRepo.findByExamIdAndStatus(
                        examId,
                        RealExamSession.Status.COMPLETED
                );

        /* 🔥 FINAL EXAM-STANDARD SORTING */
        sessions.sort(
            Comparator
                // 1️⃣ More correct answers
                .comparingInt(RealExamSession::getCorrect)
                .reversed()

                // 2️⃣ Higher percentage
                .thenComparing(
                    Comparator.comparingDouble(RealExamSession::getScorePercent)
                              .reversed()
                )

                // 3️⃣ Fewer wrong answers
                .thenComparingInt(RealExamSession::getWrong)

                // 4️⃣ Faster completion time
                .thenComparingLong(this::timeTakenSeconds)
        );

        List<RealExamRankResponse> result = new ArrayList<>();
        int rank = 1;

        for (RealExamSession s : sessions) {
            String userName = userRepo
                    .findById(s.getUserId())
                    .map(u -> u.getName())
                    .orElse("User");

            result.add(
                new RealExamRankResponse(
                    rank++,
                    userName,
                    s.getTotal(),
                    s.getCorrect(),
                    s.getWrong(),
                    s.getScorePercent(),
                    timeTakenSeconds(s)   // ✅ SEND TIME
                )
            );
        }

        return result;
    }

    /* ================= TIME HELPER ================= */
    private long timeTakenSeconds(RealExamSession s) {
        if (s.getStartedAt() == null || s.getEndTime() == null) {
            return 0; // frontend safely shows —
        }
        return Duration
                .between(s.getStartedAt(), s.getEndTime())
                .getSeconds();
    }
}