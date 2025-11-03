import React, { useState } from 'react';
import './IshihiraTest.css';

function IshihiraTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({
    protanopia: 0,
    deuteranopia: 0,
    tritanopia: 0
  });
  const [testComplete, setTestComplete] = useState(false);

  const questions = [
    {
      id: 1,
      correctAnswer: '12',
      userAnswer: null,
      type: 'standard'
    },
    {
      id: 2,
      correctAnswer: '8',
      userAnswer: null,
      type: 'standard'
    },
    {
      id: 3,
      correctAnswer: '5',
      userAnswer: null,
      type: 'standard'
    },
    {
      id: 4,
      correctAnswer: '29',
      userAnswer: null,
      type: 'standard'
    },
    {
      id: 5,
      correctAnswer: '74',
      userAnswer: null,
      type: 'standard'
    }
  ];

  const handleAnswer = (answer) => {
    const newScores = { ...scores };
    
    if (answer !== questions[currentQuestion].correctAnswer) {
      if (answer === '' || answer === 'nothing') {
        newScores.deuteranopia++;
      } else {
        newScores.protanopia++;
      }
    }

    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setTestComplete(true);
    }
  };

  const getResult = () => {
    const maxScore = Math.max(scores.protanopia, scores.deuteranopia, scores.tritanopia);
    
    if (maxScore === 0) return 'Normal Color Vision';
    if (scores.protanopia > scores.deuteranopia && scores.protanopia > scores.tritanopia) {
      return 'Protanopia (Red-Blind)';
    }
    if (scores.deuteranopia > scores.protanopia && scores.deuteranopia > scores.tritanopia) {
      return 'Deuteranopia (Green-Blind)';
    }
    if (scores.tritanopia > scores.protanopia && scores.tritanopia > scores.deuteranopia) {
      return 'Tritanopia (Blue-Yellow Blind)';
    }
    return 'Normal Color Vision';
  };

  if (testComplete) {
    return (
      <div className="test-results">
        <h2>Test Complete!</h2>
        <div className="result-card">
          <h3>Result: {getResult()}</h3>
          <div className="scores">
            <div className="score-item">
              <span>Protanopia Score:</span>
              <strong>{scores.protanopia}/5</strong>
            </div>
            <div className="score-item">
              <span>Deuteranopia Score:</span>
              <strong>{scores.deuteranopia}/5</strong>
            </div>
            <div className="score-item">
              <span>Tritanopia Score:</span>
              <strong>{scores.tritanopia}/5</strong>
            </div>
          </div>
        </div>
        <button 
          className="btn-restart"
          onClick={() => {
            setCurrentQuestion(0);
            setScores({ protanopia: 0, deuteranopia: 0, tritanopia: 0 });
            setTestComplete(false);
          }}
        >
          Retake Test
        </button>
      </div>
    );
  }

  return (
    <div className="ishihira-test">
      <div className="progress">
        <p>Question {currentQuestion + 1} of {questions.length}</p>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="test-question">
        <h2>What number do you see?</h2>
        <div className="color-plate">
          {/* This would typically be an image */}
          <div className="plate-image" style={{
            background: 'radial-gradient(circle, #FF6B6B 0%, #FF8E8E 100%)',
            width: '300px',
            height: '300px',
            borderRadius: '12px',
            margin: '0 auto'
          }}>
            <span className="plate-number">{questions[currentQuestion].id}</span>
          </div>
        </div>

        <div className="answer-options">
          <button onClick={() => handleAnswer('12')}>12</button>
          <button onClick={() => handleAnswer('8')}>8</button>
          <button onClick={() => handleAnswer('5')}>5</button>
          <button onClick={() => handleAnswer('nothing')}>Can't See</button>
        </div>
      </div>
    </div>
  );
}

export default IshihiraTest;
