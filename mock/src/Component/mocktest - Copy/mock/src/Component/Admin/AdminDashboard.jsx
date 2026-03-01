import React, { useState } from "react";
import ExamManager from "./ExamManager";
import SubjectManager from "./SubjectManager";
import TopicManager from "./TopicManager";
import QuestionManager from "./QuestionManager";
import AdminNavbar from "./AdminNavbar";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("exam");

  const tabStyle = (tab) =>
    `px-4 py-2 rounded font-medium ${
      activeTab === tab
        ? "bg-blue-600 text-white"
        : "bg-white hover:bg-gray-200"
    }`;

  return (
    <div>
            <AdminNavbar/>
  
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-2xl font-bold text-center mb-6">
        Admin Dashboard
      </h1>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        <button onClick={() => setActiveTab("exam")} className={tabStyle("exam")}>
          Exam Manager
        </button>

        <button onClick={() => setActiveTab("subject")} className={tabStyle("subject")}>
          Subject Manager
        </button>

        <button onClick={() => setActiveTab("topic")} className={tabStyle("topic")}>
          Topic Manager
        </button>

        <button onClick={() => setActiveTab("question")} className={tabStyle("question")}>
          Question Manager
        </button>
      </div>

      {/* Content */}
      {activeTab === "exam" && <ExamManager />}
      {activeTab === "subject" && <SubjectManager />}
      {activeTab === "topic" && <TopicManager />}
      {activeTab === "question" && <QuestionManager />}
    </div>
      </div>
    
  );
};

export default AdminDashboard;
