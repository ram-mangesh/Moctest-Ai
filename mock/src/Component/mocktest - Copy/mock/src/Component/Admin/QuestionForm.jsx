import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const emptyForm = {
  question: "",
  options: ["", "", "", ""],
  correct: 0
};

const QuestionForm = ({
  topicId,
  editQuestion,
  setEditQuestion,
  refresh
}) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editQuestion) {
      setForm({
        question: editQuestion.question,
        options: editQuestion.options,
        correct: editQuestion.correct
      });
    } else {
      setForm(emptyForm);
    }
  }, [editQuestion]);

  const handleOptionChange = (i, value) => {
    const ops = [...form.options];
    ops[i] = value;
    setForm({ ...form, options: ops });
  };

  const submit = async () => {
    if (!topicId) {
      alert("Select topic first");
      return;
    }

    if (!form.question.trim()) {
      alert("Enter question");
      return;
    }

    const payload = {
      question: form.question,
      options: form.options,
      correct: form.correct,
      topicId: Number(topicId) // ✅ MOST IMPORTANT
    };

    try {
      if (editQuestion) {
        await api.put(`/admin/questions/${editQuestion.id}`, payload);
        alert("✅ Question Updated");
      } else {
        await api.post("/admin/questions", payload);
        alert("✅ Question Added");
      }

      setForm(emptyForm);
      setEditQuestion(null);
      refresh();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save question");
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded shadow mb-6">
      <h3 className="font-bold mb-3">
        {editQuestion ? "Edit Question" : "Add Question"}
      </h3>

      <input
        value={form.question}
        onChange={(e) =>
          setForm({ ...form, question: e.target.value })
        }
        placeholder="Question"
        className="border p-2 w-full mb-2 rounded"
      />

      {form.options.map((opt, i) => (
        <input
          key={i}
          value={opt}
          onChange={(e) => handleOptionChange(i, e.target.value)}
          placeholder={`Option ${i + 1}`}
          className="border p-2 w-full mb-2 rounded"
        />
      ))}

      <select
        value={form.correct}
        onChange={(e) =>
          setForm({ ...form, correct: Number(e.target.value) })
        }
        className="border p-2 w-full mb-4 rounded"
      >
        {[0, 1, 2, 3].map((i) => (
          <option key={i} value={i}>
            Correct Option {i + 1}
          </option>
        ))}
      </select>

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        {editQuestion ? "Update" : "Add"}
      </button>
    </div>
  );
};

export default QuestionForm;
