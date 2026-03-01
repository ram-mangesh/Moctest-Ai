package com.chat.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.chat.dto.QuestionResponse;
import com.chat.entity.Question;
import com.chat.repo.QuestionRepository;

@RestController
@RequestMapping("/api/user/questions")
public class UserQuestionController {

    private final QuestionRepository questionRepo;

    public UserQuestionController(QuestionRepository questionRepo) {
        this.questionRepo = questionRepo;
    }

    @GetMapping
    public List<QuestionResponse> getByTopic(@RequestParam Long topicId) {

        return questionRepo.findByTopicId(topicId)
                .stream()
                .map(q -> new QuestionResponse(
                        q.getId(),
                        q.getQuestion(),
                        q.getOptions(),
                        q.getCorrect(),
                        q.getTopic().getId()
                ))
                .toList();
    }

}

