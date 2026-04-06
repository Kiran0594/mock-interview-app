import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Home from './components/Home';
import { Interview } from './components/Interview';
import Result from './components/Result';
import Dashboard from './components/Dashboard';
import questions from './data/questions';

function App() {
  const [user, setUser] = useState(localStorage.getItem('user') || '');
  const [score, setScore] = useState(null);

  return (
    <Router>
      <AppRoutes user={user} setUser={setUser} score={score} setScore={setScore} />
    </Router>
  );
}

function AppRoutes({ user, setUser, score, setScore }) {
  const navigate = useNavigate();

  const handleLogin = (username) => {
    if (!username) return;
    setUser(username);
    localStorage.setItem('user', username);
    navigate('/home');
  };

  const handleStartInterview = () => {
    navigate('/interview');
  };

  const handleSubmitInterview = (selectedAnswers) => {
    const calculatedScore = selectedAnswers.reduce((total, answer, index) => {
      return total + (answer === questions[index].answer ? 1 : 0);
    }, 0);

    setScore(calculatedScore);
  };

  const handleRestart = () => {
    setScore(null);
    navigate('/dashboard');
  };

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={handleLogin} />} />
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route path="/home" element={<Home />} />
      <Route path="/interview" element={<Interview onSubmit={handleSubmitInterview} />} />
      <Route path="/result" element={<Result score={score ?? 0} total={questions.length} onRestart={handleRestart} />} />
      <Route path="/dashboard" element={<Dashboard user={user} onStartInterview={handleStartInterview} />} />
    </Routes>
  );
}

export default App;