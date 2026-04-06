import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

export function Interview({ onSubmit }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  
  const navigate = useNavigate();
  const location = useLocation();

  const course = location.state?.course || "react";
  const key = course.replace(/\s+/g, '').toLowerCase();

  useEffect(() => {
    axios.get('/data/questions.json')
      .then(res => {
        const data = res.data[key];

        if (!data) {
          alert("No questions available for this course");
          return;
        }

        setQuestions(data);
        setSelectedAnswers(Array(data.length).fill('')); // initialize answers
      })
      .catch(() => {
        alert("Error loading questions");
      });
  }, [key]);

  if (!questions.length) {
    return <h3 className="text-center mt-5">Loading questions...</h3>;
  }

  const question = questions[currentIndex];

  const handleSelect = (answer) => {
    const updated = [...selectedAnswers];
    updated[currentIndex] = answer;
    setSelectedAnswers(updated);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswers.includes('')) {
      alert('Answer all questions');
      return;
    }
    navigate('/result', {
  state: {
    questions,
    selectedAnswers
  }
});
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="container mt-4">
      <div className="progress mb-4" style={{height:'15px'}}>
        <div className="progress-bar bg-info" style={{width:`${progress}%`}}></div>
      </div>

      <motion.div
        key={currentIndex}
        className="card p-4"
        initial={{opacity:0,x:50}}
        animate={{opacity:1,x:0}}
        transition={{duration:0.4}}
      >

        <div className="d-flex justify-content-between mb-3">

          <button
            className="btn btn-secondary"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            Previous
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              className="btn btn-primary"
              onClick={handleNext}
              disabled={!selectedAnswers[currentIndex]}
            >
              Next
            </button>
          ) : (
            <button
              className="btn btn-success"
              onClick={handleSubmit}
            >
              Submit
            </button>
          )}

        </div>

        <p className="text-muted">
          Question {currentIndex + 1} / {questions.length}
        </p>

        <h4>{question.prompt}</h4>

        <div className="d-grid gap-2 mt-3">
          {question.options.map((option, i) => (
            <button
              key={i}
              className={`btn ${
                selectedAnswers[currentIndex] === option
                  ? 'btn-primary'
                  : 'btn-outline-primary'
              }`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>

      </motion.div>
    </div>
  );
}