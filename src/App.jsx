import { useEffect, useMemo, useState } from 'react';
import questions from './questions.json';

const DURATION = 35 * 60;
const letters = ['A', 'B', 'C', 'D'];

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function gradeFor(score) {
  if (score >= 36) return 'Excellent';
  if (score >= 32) return 'Very good';
  if (score >= 28) return 'Good';
  if (score >= 20) return 'Fair';
  return 'More revision needed';
}

export default function App() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () => questions.reduce((total, question, index) => total + (answers[index] === question.a ? 1 : 0), 0),
    [answers]
  );
  const percentage = Math.round((score / questions.length) * 100);
  const question = questions[current];

  function finishExam(expired = false) {
    if (submitted) return;
    setSubmitted(true);
    setTimeExpired(expired);
  }

  useEffect(() => {
    if (submitted) return undefined;
    const timer = window.setInterval(() => {
      setTimeLeft((remaining) => Math.max(0, remaining - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (timeLeft === 0 && !submitted) {
      setTimeExpired(true);
      setSubmitted(true);
    }
  }, [timeLeft, submitted]);

  function chooseAnswer(optionIndex) {
    if (submitted) return;
    setAnswers((previous) => ({ ...previous, [current]: optionIndex }));
  }

  function retake() {
    setCurrent(0);
    setAnswers({});
    setTimeLeft(DURATION);
    setSubmitted(false);
    setShowReview(false);
    setTimeExpired(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (submitted) {
    return (
      <main className="page-shell">
        <header className="topbar"><div className="brand-mark">DA</div><div><strong>Data Analysis</strong><span>Practice CBT Examination</span></div><span className="status-pill">Completed</span></header>
        <section className="result-card">
          <div className="result-icon">✓</div>
          <p className="eyebrow">EXAMINATION COMPLETED</p>
          <h1>Your result</h1>
          <div className="score-line"><strong>{score}<small> / {questions.length}</small></strong><span>{percentage}%</span></div>
          <div className="score-track"><span style={{ width: `${percentage}%` }} /></div>
          <h2 className="grade">{gradeFor(score)}</h2>
          <p className="result-copy">You answered {answeredCount} of {questions.length} questions. {timeExpired ? 'The examination ended when the timer reached zero.' : 'Review the explanations to identify topics that need more practice.'}</p>
          <div className="result-actions"><button className="primary-btn" onClick={() => setShowReview((value) => !value)}>{showReview ? 'Hide answer review' : 'Review answers'}</button><button className="secondary-btn" onClick={retake}>Retake examination</button></div>
        </section>
        {showReview && <section className="review-section"><div className="section-heading"><div><p className="eyebrow">LEARNING REVIEW</p><h2>Answers and explanations</h2></div><span className="review-count">{questions.length} questions</span></div>
          {questions.map((item, index) => {
            const selected = answers[index];
            const correct = selected === item.a;
            return <article className="review-item" key={index}>
              <div className="review-title"><span>Q{index + 1}</span><h3>{item.q}</h3><b className={correct ? 'correct-badge' : 'wrong-badge'}>{correct ? 'Correct' : selected === undefined ? 'Unanswered' : 'Incorrect'}</b></div>
              <p className={correct ? 'answer-good' : 'answer-bad'}>Your answer: {selected === undefined ? 'Not answered' : `${letters[selected]}. ${item.o[selected]}`}</p>
              <p className="answer-good">Correct answer: {letters[item.a]}. {item.o[item.a]}</p>
              <p className="explanation">{item.e}</p>
            </article>;
          })}
        </section>}
        <footer>Practice material for learning purposes. This is not an official examination.</footer>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <header className="topbar"><div className="brand-mark">DA</div><div><strong>Data Analysis</strong><span>Practice CBT Examination</span></div><span className="status-pill live"><i /> In progress</span></header>
      <section className="intro"><p className="eyebrow">LESSON 8 · FULL CBT</p><h1>Full CBT Examination</h1><p>Test your understanding of the Data Analysis lessons. Choose the best answer for each question.</p>
        <div className="exam-stats"><div><strong>40</strong><span>Questions</span></div><div><strong>35 min</strong><span>Duration</span></div><div><strong>40</strong><span>Total marks</span></div></div>
      </section>
      <section className="exam-layout">
        <div className="exam-main">
          <div className="progress-card"><div className="progress-meta"><span>EXAM PROGRESS</span><strong>{answeredCount}/{questions.length} answered</strong></div><div className="progress-track"><span style={{ width: `${(answeredCount / questions.length) * 100}%` }} /></div></div>
          <article className="question-card">
            <div className="question-meta"><span>QUESTION {current + 1}</span><span>{current + 1} OF {questions.length}</span></div>
            <h2>{question.q}</h2>
            <div className="options-list">{question.o.map((option, index) => <button key={index} className={`option ${answers[current] === index ? 'selected' : ''}`} onClick={() => chooseAnswer(index)}><span className="option-letter">{letters[index]}</span><span>{option}</span>{answers[current] === index && <span className="selected-check">✓</span>}</button>)}</div>
            <div className="question-controls"><button className="secondary-btn" onClick={() => setCurrent((value) => Math.max(0, value - 1))} disabled={current === 0}>← Previous</button><button className="primary-btn" onClick={() => setCurrent((value) => Math.min(questions.length - 1, value + 1))} disabled={current === questions.length - 1}>Next question →</button></div>
          </article>
          <div className="submit-area"><p>{answeredCount === questions.length ? 'All questions answered. You can submit your examination.' : `Answer all ${questions.length} questions to submit. ${questions.length - answeredCount} remaining.`}</p><button className="submit-btn" disabled={answeredCount !== questions.length} onClick={() => finishExam(false)}>Submit examination</button></div>
        </div>
        <aside className="sidebar">
          <div className={`timer-card ${timeLeft < 300 ? 'timer-warning' : ''}`}><span>TIME REMAINING</span><strong>{formatTime(timeLeft)}</strong><small>{timeLeft < 300 ? 'Time is running low' : 'Manage your time carefully'}</small></div>
          <div className="navigator-card"><div className="navigator-heading"><h3>Question navigator</h3><span>{answeredCount}/{questions.length}</span></div><div className="legend"><span><i className="legend-current" /> Current</span><span><i className="legend-answered" /> Answered</span><span><i className="legend-empty" /> Unanswered</span></div><div className="question-grid">{questions.map((_, index) => <button key={index} onClick={() => setCurrent(index)} className={`${current === index ? 'current' : ''} ${answers[index] !== undefined ? 'answered' : ''}`}>{index + 1}</button>)}</div></div>
        </aside>
      </section>
      <footer>Practice material for learning purposes. This is not an official examination.</footer>
    </main>
  );
}
