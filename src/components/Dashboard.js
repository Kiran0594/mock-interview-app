import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard({ user, onStartInterview }) {
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{height:'100vh'}}>
        <motion.div className="card p-5 text-center" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}}>
          <h2>Access Restricted</h2>
          <p>Please login to continue</p>
          <button className="btn btn-primary" onClick={()=>navigate('/login')}>Login</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      
      <motion.div className="card p-5 text-center" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}}>
        <div className="avatar">
            {user?.charAt(0).toUpperCase()}
          </div>
        <h1>Welcome, {user}</h1>
        <p className="text-muted">Ready for your mock interview?</p>

        <div className="d-grid gap-3 mt-4">
          <button className="btn btn-success" onClick={onStartInterview}>
            Start Interview
          </button>

          <button className="btn btn-outline-dark" onClick={()=>navigate('/home')}>
            Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
