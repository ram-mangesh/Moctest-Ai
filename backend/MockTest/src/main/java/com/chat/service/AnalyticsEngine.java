package com.chat.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.chat.dto.AnalyticsResult;
import com.chat.entity.QuestionAttempt;

@Service
public class AnalyticsEngine {

    private static final int WINDOW = 10;

    public AnalyticsResult analyze(List<QuestionAttempt> history) {

        int stress = 0;
        int risk = 0;
        int confidence = 70;
        int readiness;

        boolean showCalmUI = false;
        boolean strategyWarning = false;
        boolean mistakeRisk = false;

        int warningTick = 0;

        System.out.println("\n================ ANALYTICS START ================");
        System.out.println("📥 Attempts received: " + history.size());

        List<QuestionAttempt> recent =
                history.size() > WINDOW
                        ? history.subList(history.size() - WINDOW, history.size())
                        : history;

        QuestionAttempt last = recent.get(recent.size() - 1);

        /* 1️⃣ Cognitive Drift */
        if (recent.size() >= 3) {
            int t1 = recent.get(recent.size() - 3).getTimeSpent();
            int t2 = recent.get(recent.size() - 2).getTimeSpent();
            int t3 = recent.get(recent.size() - 1).getTimeSpent();

            if (t3 > t2 && t2 > t1) {
                stress += 15;
                confidence -= 5;
                System.out.println("🧠 Cognitive drift detected");
            }
        }

        /* 2️⃣ Option churn */
        stress += Math.min(20, last.getOptionChanges() * 4);

        /* 3️⃣ Time pressure */
        if (last.getTimeSpent() > 60) {
            stress += 10;
            System.out.println("⌛ Long time spent");
        }

        /* 4️⃣ Confidence from recent accuracy */
        long correct = recent.stream()
                .filter(QuestionAttempt::isAnsweredCorrect)
                .count();

        double accuracy = (double) correct / recent.size();
        confidence = (int) (accuracy * 100);

        System.out.println("🎯 Recent accuracy: " + confidence + "%");

        /* 5️⃣ Strategy risk */
        long risky = recent.stream()
                .filter(a -> a.getTimeSpent() > 90 || a.getOptionChanges() >= 3)
                .count();

        if (risky >= 4) {
            risk = 25;
            strategyWarning = true;
            System.out.println("⚠️ Strategy risk");
        }

        /* 6️⃣ Careless mistake forecast (TEMPORARY) */
        if (
            stress >= 35 ||
            confidence <= 30 ||
            last.getOptionChanges() >= 3
        ) {
            mistakeRisk = true;
            warningTick++;   // 🔥 forces UI refresh
        }

        /* 7️⃣ Forgetting curve */
        if (confidence < 45 && recent.size() >= 5) {
            System.out.println("🧠 Forgetting curve risk");
        }

        /* 8️⃣ Calm UI */
        if (
        	    stress >= 40 ||                 // lower threshold
        	    (mistakeRisk && confidence < 35)
        	) {
        	    showCalmUI = true;
        	    System.out.println("🌙 Calm UI activated");
        	}


        /* 9️⃣ Readiness (human-safe) */
        readiness = (int)(
                (confidence * 0.6) +
                ((100 - stress) * 0.3) +
                ((100 - risk) * 0.1)
        );

        /* 🔟 Normalization */
        stress = clamp(stress);
        confidence = clamp(confidence);
        risk = clamp(risk);
        readiness = clamp(readiness);

        System.out.println(
            "⚠️ mistakeRisk=" + mistakeRisk +
            " stress=" + stress +
            " confidence=" + confidence +
            " optionChanges=" + last.getOptionChanges()
        );

        System.out.println("================ ANALYTICS END =================\n");

        return new AnalyticsResult(
                stress,
                risk,
                confidence,
                readiness,
                showCalmUI,
                strategyWarning,
                mistakeRisk,
                warningTick
        );
    }

    private int clamp(int v) {
        return Math.min(100, Math.max(0, v));
    }
}
