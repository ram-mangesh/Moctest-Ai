import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Registraion from '../Auth/Registraion'
import ProtectedRoute from '../Auth/ProtectedRoute'
import ExamPage from '../User/Pages/ExamPage'
import TestPage from '../User/Pages/TestPage'
import SubjectPage from '../User/Pages/SubjectPage'
import ResultPage from '../User/Pages/ResultPage'
import Login from '../Auth/Login'
import Home from '../User/Pages/Home'
import TopicPage from '../User/Pages/TopicPage'

import MockTestPage from '../MockTest/MockTest'
import ProgressPage from '../User/Pages/ProgressPage'
import HistoryPage from '../User/Pages/HistoryPage'
import LandingPage from '../User/Pages/LandingPage'
import GroupExamList from '../Group/GroupExamList'
import GroupLobby from '../Group/GroupLobby'
import GroupMockTest from '../Group/GroupMockTest'
import Leaderboard from '../Group/Leaderboard '
import RealExamPreviewPage from '../RealExam/RealExamPreviewPage'
import RealExamsPage from '../RealExam/RealExamsPage'
import RealExamRankingPage from '../RealExam/RealExamRankingPage'
import AssignmentList from '../Assignment/AssignmentList'

const UserRoutes = () => {
  return (
   <Routes>
    <Route path="/" element={<LandingPage/>} />

    <Route path="/login" element={<Login/>} />
    <Route path="/register" element={<Registraion/>} />




    <Route
      path="/exam/:examId"
      element={
        <ProtectedRoute>
          <SubjectPage />
        </ProtectedRoute>
      }
    />

   <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

    <Route
      path="/subject/:subjectId"
      element={
        <ProtectedRoute>
          <TopicPage/>
        </ProtectedRoute>
      }
    />

    <Route
      path="/test/:topicId"
      element={
        <ProtectedRoute>
          <MockTestPage />
        </ProtectedRoute>
      }
    />

    <Route
      path="/result"
      element={
        <ProtectedRoute>
          <ResultPage />
        </ProtectedRoute>
      }
    />

     <Route
        path="/progress"
        element={
          <ProtectedRoute>
            <ProgressPage />
          </ProtectedRoute>
        }
      />

      <Route
  path="/history"
  element={
    <ProtectedRoute>
      <HistoryPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/group-exams"
  element={
    <ProtectedRoute>
      <GroupExamList />
    </ProtectedRoute>
  }
/>

<Route
  path="/group-exams/:id"
  element={
    <ProtectedRoute>
      <GroupLobby />
    </ProtectedRoute>
  }
/>

<Route
  path="/group-exams/:id/start"
  element={
    <ProtectedRoute>
      <GroupMockTest />
    </ProtectedRoute>
  }
/>

<Route
  path="/group-exams/:id/leaderboard"
  element={
    <ProtectedRoute>
      <Leaderboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/real-exams"
  element={
    <ProtectedRoute>
      <RealExamsPage  />
    </ProtectedRoute>
  }
/>


<Route
  path="/real-exam-ranking"
  element={
    <ProtectedRoute>
      <RealExamRankingPage  />
    </ProtectedRoute>
  }
/>

    <Route
        path="/assignments"
        element={
          <ProtectedRoute>
            <AssignmentList />
          </ProtectedRoute>
        }
      />


<Route
  path="/real-exam/:examId"
  element={
    <ProtectedRoute>
      <RealExamPreviewPage  />
    </ProtectedRoute>
  }
/>

<Route
  path="/real-exam/start/:examId"
  element={
    <ProtectedRoute>
      <MockTestPage mode="REAL"  />
    </ProtectedRoute>
  }
/>





    
  </Routes>
  )
}

export default UserRoutes
