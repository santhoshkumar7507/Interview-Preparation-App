import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { interviewService } from '../services/api';
import { Send, CheckCircle2, XCircle, ChevronLeft, Award, Sparkles, BrainCircuit, Target, ArrowRight } from 'lucide-react';

const Practice = () => {
  const [searchParams] = useSearchParams();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const navigate = useNavigate();

  const selectedTopic = searchParams.get('topic');
  const selectedDifficulty = searchParams.get('difficulty');

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const data = await interviewService.getQuestions(selectedTopic, selectedDifficulty);
        setQuestions(data);
      } catch (err) {
        console.error("Failed to fetch questions", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [selectedTopic, selectedDifficulty]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAnswer || showFeedback) return;
    
    setSubmitting(true);
    try {
      const data = await interviewService.submitAnswer(questions[currentIndex].id, selectedAnswer);
      const correct = data.score === 100;
      
      setIsCorrect(correct);
      setShowFeedback(true);

      setUserAnswers(prev => [...prev, {
        question: questions[currentIndex],
        userAnswer: selectedAnswer,
        score: data.score,
        feedback: data.feedback,
        isCorrect: correct
      }]);

      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setSelectedAnswer('');
          setShowFeedback(false);
          setIsCorrect(null);
        } else {
          setIsFinished(true);
        }
        setSubmitting(false);
      }, 1500);

    } catch (err) {
      console.error("Failed to submit answer", err);
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="container" style={{ textAlign: 'center', padding: '10rem 2rem' }}>
      <div className="animate-float" style={{ color: 'var(--primary)', marginBottom: '2rem' }}><BrainCircuit size={48} /></div>
      <h2 style={{ fontSize: '2rem' }}>Assembling <span className="gradient-text">Challenges</span>...</h2>
    </div>
  );

  if (questions.length === 0) return (
    <div className="container" style={{ textAlign: 'center', padding: '10rem 2rem' }}>
      <div className="glass-card fade-in-up" style={{ padding: '4rem', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Session <span className="gradient-text">Unavailable</span></h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>No telemetry data found for this specific specialization.</p>
        <button onClick={() => navigate('/dashboard')} className="btn btn-primary"><ChevronLeft size={18} /> Back to Dashboard</button>
      </div>
    </div>
  );

  if (isFinished) {
    const totalScore = Math.round(userAnswers.reduce((acc, curr) => acc + curr.score, 0) / userAnswers.length);
    const correctCount = userAnswers.filter(a => a.isCorrect).length;

    return (
      <div className="container fade-in-up" style={{ maxWidth: '1000px', padding: '6rem 2rem' }}>
        <header style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'inline-flex', background: 'var(--primary-gradient)', padding: '12px', borderRadius: '16px', marginBottom: '2rem', boxShadow: '0 8px 30px var(--primary-glow)' }}>
            <Award size={48} color="white" />
          </div>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>Preparation <span className="gradient-text">Complete</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Evaluation metrics for your <strong>{selectedTopic}</strong> session.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div className="glass-card stat-card" style={{ textAlign: 'center' }}>
            <div className="stat-label">Total Performance</div>
            <div className="stat-value gradient-text">{totalScore}%</div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Aggregate mastery score</p>
          </div>
          <div className="glass-card stat-card" style={{ textAlign: 'center' }}>
            <div className="stat-label">Accuracy Rate</div>
            <div className="stat-value">{correctCount}/{userAnswers.length}</div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Successful technical validations</p>
          </div>
        </div>

        <h3 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Detailed <span className="gradient-text">Analysis</span></h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {userAnswers.map((item, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '2.5rem', borderLeft: `6px solid ${item.isCorrect ? 'var(--success)' : 'var(--error)'}` }}>
              <div style={{ marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 600, lineHeight: '1.6' }}>{item.question.question_text}</div>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <div className={`tag ${item.isCorrect ? 'tag-success' : 'tag-error'}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {item.isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />} 
                  Input: {item.userAnswer}
                </div>
                {!item.isCorrect && (
                  <div className="tag tag-success">Reference: {item.question.correct_option}</div>
                )}
              </div>
              <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '12px' }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Deep Dive</div>
                <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{item.question.explanation}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '5rem', textAlign: 'center' }}>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '1.1rem' }}>Return to Intelligence Hub</button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="container fade-in-up" style={{ maxWidth: '900px', padding: '6rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <button onClick={() => navigate('/dashboard')} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', padding: '8px 16px', borderRadius: '12px' }}>
          <ChevronLeft size={20} /> Exit Evaluation
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '150px', height: '6px', background: 'var(--bg-surface)', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${((currentIndex + 1) / questions.length) * 100}%`, background: 'var(--primary-gradient)', transition: 'width 0.4s ease' }}></div>
          </div>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: 600 }}>{currentIndex + 1} / {questions.length}</span>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '4rem', position: 'relative' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
          <span className="tag" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>{currentQuestion.topic}</span>
          <span className={`tag ${currentQuestion.difficulty.toLowerCase() === 'expert' ? 'tag-error' : (currentQuestion.difficulty.toLowerCase() === 'intermediate' ? 'tag-warning' : 'tag-success')}`}>{currentQuestion.difficulty} Challenge</span>
        </div>
        
        <h2 style={{ fontSize: '2.25rem', lineHeight: '1.4', marginBottom: '3.5rem', fontWeight: 700 }}>{currentQuestion.question_text}</h2>

        <div style={{ display: 'grid', gap: '1.25rem' }}>
          {JSON.parse(currentQuestion.options || '[]').map((option, idx) => (
            <label 
              key={idx} 
              className={`choice-box ${selectedAnswer === option ? 'selected' : ''} ${showFeedback ? (option === currentQuestion.correct_option ? 'correct' : (selectedAnswer === option ? 'wrong' : '')) : ''}`}
            >
              <input 
                type="radio" 
                name="mcq" 
                value={option} 
                disabled={showFeedback}
                checked={selectedAnswer === option}
                onChange={(e) => setSelectedAnswer(e.target.value)}
                style={{ display: 'none' }}
              />
              <div className="choice-indicator"></div>
              <span style={{ fontSize: '1.1rem' }}>{option}</span>
            </label>
          ))}
        </div>

        <button 
          onClick={handleSubmit} 
          className="btn btn-primary" 
          disabled={submitting || !selectedAnswer} 
          style={{ width: '100%', marginTop: '4rem', padding: '18px', fontSize: '1.1rem' }}
        >
          {submitting ? 'Authenticating...' : <>{currentIndex < questions.length - 1 ? 'Next Validation' : 'Finalize Session'} <ArrowRight size={20} /></>}
        </button>
      </div>

      <style>{`
        .choice-box {
          padding: 1.5rem 2rem;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 1.25rem;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          background: rgba(255, 255, 255, 0.02);
        }
        .choice-box:hover:not(.disabled) {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--border-bright);
          transform: translateX(8px);
        }
        .choice-box.selected {
          background: rgba(99, 102, 241, 0.08);
          border-color: var(--primary);
        }
        .choice-indicator {
          width: 24px;
          height: 24px;
          border: 2px solid var(--border-color);
          border-radius: 50%;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }
        .choice-box.selected .choice-indicator {
          border-color: var(--primary);
          border-width: 6px;
          background: white;
        }
        .choice-box.correct {
          background: rgba(16, 185, 129, 0.1) !important;
          border-color: var(--success) !important;
          color: var(--success);
        }
        .choice-box.correct .choice-indicator {
          border-color: var(--success) !important;
          background: var(--success) !important;
        }
        .choice-box.wrong {
          background: rgba(239, 68, 68, 0.1) !important;
          border-color: var(--error) !important;
          color: var(--error);
        }
        .choice-box.wrong .choice-indicator {
          border-color: var(--error) !important;
          background: var(--error) !important;
        }
      `}</style>
    </div>
  );
};

export default Practice;
