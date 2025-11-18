'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { quizQuestions } from '@/data/wasteData';
import { CheckCircle, XCircle, Trophy, RotateCcw } from 'lucide-react';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<Array<{
    questionId: number;
    selected: number;
    correct: boolean;
  }>>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  
  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowExplanation(false);
  };
  
  const handleNext = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = selectedAnswer === quizQuestions[currentQuestion].correct;
    const newAnswers = [...answers, { 
      questionId: currentQuestion, 
      selected: selectedAnswer, 
      correct: isCorrect 
    }];
    setAnswers(newAnswers);
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setShowExplanation(true);
    
    // Auto move to next question after showing explanation
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowExplanation(false);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };
  
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setAnswers([]);
    setShowExplanation(false);
  };
  
  if (showResult) {
    const percentage = (score / quizQuestions.length) * 100;
    let message = '';
    let emoji = '';
    let color = '';
    
    if (percentage >= 80) {
      message = 'Luar biasa! Anda memiliki pemahaman yang sangat baik tentang pengelolaan sampah!';
      emoji = '🌟';
      color = 'from-yellow-400 to-orange-500';
    } else if (percentage >= 60) {
      message = 'Bagus! Terus belajar tentang pengelolaan sampah!';
      emoji = '👍';
      color = 'from-green-400 to-blue-500';
    } else {
      message = 'Tetap semangat! Pelajari kembali materi kategori untuk meningkatkan pengetahuan Anda.';
      emoji = '📚';
      color = 'from-blue-400 to-purple-500';
    }
    
    return (
      <div className="animate-fadeIn max-w-2xl mx-auto">
        <Card className={`text-center bg-gradient-to-r ${color} text-white`} animate={false}>
          <div className="text-7xl mb-6 animate-bounce">{emoji}</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Kuis Selesai!</h1>
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Trophy size={48} />
            <div className="text-6xl md:text-7xl font-bold">{score}/{quizQuestions.length}</div>
          </div>
          <div className="bg-white/20 rounded-lg p-4 mb-6">
            <p className="text-xl md:text-2xl font-semibold">Skor Anda: {percentage.toFixed(0)}%</p>
          </div>
          <p className="text-lg md:text-xl mb-8 px-4">{message}</p>
          <Button onClick={resetQuiz} variant="secondary" className="mr-4">
            <RotateCcw size={20} className="mr-2" />
            Coba Lagi
          </Button>
        </Card>
        
        {/* Review Answers */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Review Jawaban</h2>
          <div className="space-y-4">
            {quizQuestions.map((question, index) => {
              const userAnswer = answers[index];
              return (
                <Card key={question.id}>
                  <div className="flex items-start space-x-3">
                    {userAnswer.correct ? (
                      <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />
                    ) : (
                      <XCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 dark:text-white mb-2">
                        {index + 1}. {question.question}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Jawaban Anda: <span className={userAnswer.correct ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                          {question.options[userAnswer.selected]}
                        </span>
                      </p>
                      {!userAnswer.correct && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Jawaban Benar: <span className="text-green-600 font-semibold">
                            {question.options[question.correct]}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
  
  const question = quizQuestions[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;
  
  return (
    <div className="animate-fadeIn max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
            Pertanyaan {currentQuestion + 1} dari {quizQuestions.length}
          </span>
          <span className="text-sm font-semibold text-green-600 dark:text-green-400 flex items-center">
            <Trophy size={16} className="mr-1" />
            Skor: {score}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>
      
      <Card>
        <div className="mb-6">
          <div className="bg-green-100 dark:bg-green-900 rounded-lg p-4 mb-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              {question.question}
            </h2>
          </div>
        </div>
        
        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectAnswer = index === question.correct;
            const showCorrect = showExplanation && isCorrectAnswer;
            const showWrong = showExplanation && isSelected && !isCorrect;
            
            return (
              <button
                key={index}
                onClick={() => !showExplanation && handleAnswer(index)}
                disabled={showExplanation}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${
                  showCorrect
                    ? 'border-green-600 bg-green-50 dark:bg-green-900/20'
                    : showWrong
                    ? 'border-red-600 bg-red-50 dark:bg-red-900/20'
                    : isSelected
                    ? 'border-green-600 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-700'
                } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center flex-1">
                    <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                      showCorrect
                        ? 'border-green-600 bg-green-600'
                        : showWrong
                        ? 'border-red-600 bg-red-600'
                        : isSelected 
                        ? 'border-green-600 bg-green-600' 
                        : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {(isSelected || showCorrect) && (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-800 dark:text-white">{option}</span>
                  </div>
                  {showCorrect && <CheckCircle className="text-green-600" size={24} />}
                  {showWrong && <XCircle className="text-red-600" size={24} />}
                </div>
              </button>
            );
          })}
        </div>
        
        {showExplanation && (
          <div className={`p-4 rounded-lg mb-6 ${
            isCorrect 
              ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800'
          } animate-fadeIn`}>
            <div className="flex items-center mb-2">
              {isCorrect ? (
                <>
                  <CheckCircle className="text-green-600 mr-2" size={24} />
                  <span className="font-bold text-green-800 dark:text-green-300">Benar!</span>
                </>
              ) : (
                <>
                  <XCircle className="text-red-600 mr-2" size={24} />
                  <span className="font-bold text-red-800 dark:text-red-300">Kurang Tepat</span>
                </>
              )}
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              {isCorrect 
                ? 'Jawaban Anda benar! Lanjut ke pertanyaan berikutnya...' 
                : `Jawaban yang benar adalah: ${question.options[question.correct]}`}
            </p>
          </div>
        )}
        
        <Button 
          onClick={handleNext} 
          disabled={selectedAnswer === null || showExplanation} 
          className="w-full"
        >
          {currentQuestion < quizQuestions.length - 1 ? 'Pertanyaan Selanjutnya' : 'Selesai'}
        </Button>
      </Card>
    </div>
  );
}