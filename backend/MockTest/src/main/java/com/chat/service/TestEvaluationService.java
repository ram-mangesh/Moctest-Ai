package com.chat.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;

import org.springframework.stereotype.Service;

import com.chat.dto.TopicMistakeDetail;
import com.chat.entity.Question;

@Service
public class TestEvaluationService {

 public Map<String, Map<String, TopicMistakeDetail>> analyzeMistakes(
        List<Question> questions,
        Map<Long, Integer> answers
) {

    Map<String, Map<String, TopicMistakeDetail>> result = new HashMap<>();
    int questionNumber = 1;

    for (Question q : questions) {

        Integer userAnswer = answers.get(q.getId());

        boolean isMistake =
                userAnswer == null ||
                !userAnswer.equals(q.getCorrect());

        if (isMistake) {

            String subject = q.getTopic().getSubject().getName();
            String topic = q.getTopic().getName();

            // get existing detail or create new
            TopicMistakeDetail oldDetail = result
                    .computeIfAbsent(subject, s -> new HashMap<>())
                    .computeIfAbsent(
                            topic,
                            t -> new TopicMistakeDetail(0, new ArrayList<>())
                    );

            // add question number to same list
            oldDetail.getWrongQuestions().add(questionNumber);

            // create new object with incremented count
            TopicMistakeDetail updatedDetail =
                    new TopicMistakeDetail(
                            oldDetail.getCount() + 1,
                            oldDetail.getWrongQuestions()
                    );

            // put back updated object
            result.get(subject).put(topic, updatedDetail);
        }

        questionNumber++;
    }

    return result;
}

}
