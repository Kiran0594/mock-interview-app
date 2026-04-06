import { useNavigate } from 'react-router-dom';

export default function Home() {
  const nav = useNavigate();

  const courses = [
    'React','Java','DBMS','Python','DSA','AI','Blockchain',
    'Angular','NodeJS','ExpressJS','MongoDB','SQL',
    'Big Data','DevOps','UI/UX Design','AWS',
    'Docker','Kubernetes','TypeScript'
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-white">Select Interview</h2>

      <div className="row">
        {courses.map((c, i) => (
          <div key={i} className="col-md-4">
            <div className="card p-4 m-2 text-center">
              <h4>{c}</h4>

              <button
                className="btn btn-success"
                onClick={() => nav('/interview', { state: { course: c } })}
              >
                Start
              </button>

            </div>
          </div>
        ))}
      </div>

      <button
        className="btn btn-dark mt-3"
        onClick={() => nav('/dashboard')}
      >
        Dashboard
      </button>
    </div>
  );
}