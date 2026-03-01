package com.chat.security;

import com.chat.dto.AnalyticsResult;
import com.chat.entity.QuestionAttempt;
import com.chat.repo.QuestionAttemptRepository;
import com.chat.service.AnalyticsEngine;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.*;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.util.List;

@Component
public class RealtimeWebSocketHandler extends TextWebSocketHandler {

    private final AnalyticsEngine analyticsEngine;
    private final QuestionAttemptRepository repo;

    public RealtimeWebSocketHandler(
            AnalyticsEngine analyticsEngine,
            QuestionAttemptRepository repo
    ) {
        this.analyticsEngine = analyticsEngine;
        this.repo = repo;
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        System.out.println("✅ WS CONNECTED: " + session.getUri());
    }

    @Override
    protected void handleTextMessage(
            WebSocketSession session,
            TextMessage message
    ) throws Exception {

        Long sessionId = extractSessionId(session);

        List<QuestionAttempt> history =
                repo.findBySessionId(sessionId);

        if (history.isEmpty()) return;

        AnalyticsResult result =
                analyticsEngine.analyze(history);

        session.sendMessage(
                new TextMessage(JsonUtil.toJson(result))
        );
    }

    private Long extractSessionId(WebSocketSession session) {
        String path = session.getUri().getPath();
        return Long.parseLong(path.substring(path.lastIndexOf("/") + 1));
    }
}
