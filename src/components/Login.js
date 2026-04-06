import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login() {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [experience, setExperience] = useState('');
  const [about, setAbout] = useState('');
  const nav = useNavigate();

  const handleNext = () => {
    if (user && pass) {
      setStep(2);
    } else {
      alert("Enter username & password");
    }
  };

  const handleSubmit = () => {
    localStorage.setItem('user', user);
      if (!dob || !email || !phone || !experience || !about) {
        alert("Please fill all details!");
      return;
      }
      if (!email.includes('@')) {
        alert("Invalid email!");
      return;
      }

      if (phone.length < 10) {
        alert("Invalid phone number!");
      return;
     }

  localStorage.setItem('user', user);
  nav('/home');
};

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{height:'100vh'}}>
      
      <motion.div 
        className="card p-4" 
        initial={{opacity:0,y:50}} 
        animate={{opacity:1,y:0}}
        style={{width:'400px'}}
      >
        <h3 className="text-center">Mock Interview</h3>
        {step === 1 && (
          <>
            <input 
              className="form-control my-2" 
              placeholder="Username" 
              onChange={e=>setUser(e.target.value)} 
            />

            <input 
              type="password" 
              className="form-control my-2" 
              placeholder="Password" 
              onChange={e=>setPass(e.target.value)} 
            />

            <button className="btn btn-primary w-100 mt-2" onClick={handleNext}>
              Next ➡
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <input type="date" className="form-control my-2" onChange={e=>setDob(e.target.value)} />
            <input type="email" className="form-control my-2" placeholder="Email"
              onChange={e=>setEmail(e.target.value)} />
            <input type="number" className="form-control my-2" placeholder="Phone Number"
              onChange={e=>setPhone(e.target.value)} />
            
            <select className="form-select my-2" onChange={e=>setExperience(e.target.value)} required>
              <option value="">Select Experience Level</option>
              <option value="fresher">Fresher</option>
              <option value="1-3">1-3 years</option>
              <option value="3+">3+ years</option>
            </select>

            <textarea className="form-control my-2" placeholder="Tell us about yourself" onChange={e=>setAbout(e.target.value)}></textarea>

            <div className="d-flex gap-2">
              <button className="btn btn-secondary w-50" onClick={()=>setStep(1)}>
                ⬅ Back
              </button>

              <button className="btn btn-success w-50" onClick={handleSubmit}>
                Submit ✅
              </button>
            <div className="avatar">
              {user?.charAt(0).toUpperCase()}
            </div>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
  