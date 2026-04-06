import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Result() {
  const nav = useNavigate();
  const location = useLocation();

  const { questions, selectedAnswers } = location.state || {};

  if (!questions || !selectedAnswers) {
    return <h3 className="text-center mt-5">No result data found 😅</h3>;
  }

  let score = 0;

  questions.forEach((q, i) => {
    if (q && q.answer === selectedAnswers[i]) {
      score++;
    }
  });

  const total = questions.length;
  const percent = ((score / total) * 100).toFixed(1);

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <motion.div
        className="card p-5 text-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ maxWidth: '400px', width: '100%' }}
      >
        <h2 className="mb-3"> Interview Completed!</h2>

        <div className="mb-4">
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold' }}>
            {score}/{total}
          </h1>
          <p className="text-muted">Score</p>
        </div>

        <div className="progress mb-4" style={{ height: '20px', borderRadius: '10px' }}>
          <div
            className="progress-bar bg-success"
            style={{ width: `${percent}%` }}
          >
            {percent}%
          </div>
        </div>
        <p className="text-muted">
          {percent >= 80 ? "Excellent " :
           percent >= 50 ? "Good " :
           "Needs Improvement "}
        </p>

        <div className="d-grid gap-2">
          <button
            className="btn btn-primary"
            onClick={() => nav('/home')}
          >
            Restart Interview
          </button>

          <button
            className="btn btn-dark"
            onClick={() => nav('/dashboard')}
          >
            Go to Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
}