"use client";
import React from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";
import reducer from "./reducer";
import initialState from "./initialState";
import QuestionCard from "./QuestionCard";

export default function RandomQuizPage() {
  const [state, dispatch] = React.useReducer(reducer, initialState);
  const [displayedScore, setDisplayedScore] = React.useState(0);
  const [scoreBump, setScoreBump] = React.useState(false);
  const [streak, setStreak] = React.useState(0);

  // Timer effect: dispatch TICK every second while timerActive
  React.useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (state.timerActive) {
      interval = setInterval(() => {
        dispatch({ type: "TICK" });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state.timerActive]);

  // Animate score count up
  React.useEffect(() => {
    if (state.score !== displayedScore) {
      setScoreBump(true);
      const diff = state.score - displayedScore;
      let step = Math.ceil(Math.abs(diff) / 20);
      if (step < 1) step = 1;
      const increment = diff > 0 ? step : -step;
      const interval = setInterval(() => {
        setDisplayedScore((prev) => {
          if (
            (increment > 0 && prev + increment >= state.score) ||
            (increment < 0 && prev + increment <= state.score)
          ) {
            clearInterval(interval);
            setScoreBump(false);
            return state.score;
          }
          return prev + increment;
        });
      }, 20);
      return () => clearInterval(interval);
    }
    setScoreBump(false);
  }, [displayedScore, state.score]);

  // Track streak of correct answers
  React.useEffect(() => {
    if (state.selectedAnswer) {
      const question = state.questions[state.currentQuestionIndex];
      if (state.selectedAnswer === question?.correct_answer) {
        setStreak((prev) => prev + 1);
      } else {
        setStreak(0);
      }
    }
    // Reset streak on quiz restart
    if (!state.quizStarted) setStreak(0);
  }, [
    state.selectedAnswer,
    state.quizStarted,
    state.questions,
    state.currentQuestionIndex,
  ]);

  const startQuiz = async () => {
    dispatch({ type: "START_QUIZ" });
    try {
      const res = await fetch("https://opentdb.com/api.php?amount=10");
      const data = await res.json();
      if (data.response_code !== 0) {
        dispatch({ type: "FETCH_ERROR", error: "Failed to fetch questions" });
      } else {
        dispatch({ type: "SET_QUESTIONS", questions: data.results });
      }
    } catch (e) {
      dispatch({ type: "FETCH_ERROR", error: "Network error" });
    }
  };

  // Handle answer selection and navigation
  const handleSelectAnswer = (answer: string) => {
    dispatch({ type: "SELECT_ANSWER", payload: answer });
  };
  const handleNext = () => {
    dispatch({ type: "NEXT_QUESTION" });
  };
  const handlePrev = () => {
    dispatch({ type: "PREV_QUESTION" });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen">
      <Header className="w-full" />
      <main className="flex-1 flex flex-col items-center justify-center text-center w-full">
        {!state.quizStarted && (
          <>
            <h1 className="text-3xl font-bold">Random Quiz</h1>
            <p className="text-lg">
              Test your knowledge with a random selection of questions!
            </p>

            <Button onClick={startQuiz} className="mt-4">
              ▶ START QUIZ
            </Button>
          </>
        )}

        {/* Progress Bar, Score, Timers */}
        {state.quizStarted && !state.quizFinished && (
          <>
            {/* Progress Bar */}
            <div className="w-full max-w-lg mx-auto h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-pink-500 transition-all duration-300"
                style={{
                  width: `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%`,
                }}
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-4 mt-2">
              <div
                className={`bg-yellow-100 text-yellow-800 px-4 py-2 rounded font-bold shadow flex items-center transition-transform duration-300 ${scoreBump ? "scale-125" : ""}`}
              >
                <span className="mr-2">Score:</span>
                <span className="tabular-nums">{displayedScore}</span>
                {streak >= 2 && (
                  <span className="ml-3 flex items-center animate-fire">
                    {/* Simple fire SVG */}
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2C12 2 7 7 7 12C7 16 10 19 12 19C14 19 17 16 17 12C17 7 12 2 12 2Z"
                        fill="#fbbf24"
                      />
                      <path
                        d="M12 22C10 22 8 20 8 18C8 16 10 15 12 15C14 15 16 16 16 18C16 20 14 22 12 22Z"
                        fill="#f59e42"
                      />
                    </svg>
                    <span className="ml-1 font-bold text-orange-500">
                      x{streak}
                    </span>
                  </span>
                )}
              </div>
              <div
                className={`bg-blue-100 text-blue-800 px-4 py-2 rounded font-semibold shadow ${state.questionTime >= 15 ? "animate-pulse-timer" : ""}`}
              >
                Time: {state.questionTime}s
              </div>
              <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded font-semibold shadow">
                Total: {state.totalTime}s
              </div>
            </div>
          </>
        )}
        <style jsx global>{`
          @keyframes fire {
            0% {
              transform: scale(1) rotate(-5deg);
            }
            20% {
              transform: scale(1.2) rotate(5deg);
            }
            40% {
              transform: scale(1.1) rotate(-5deg);
            }
            60% {
              transform: scale(1.2) rotate(5deg);
            }
            80% {
              transform: scale(1.1) rotate(-5deg);
            }
            100% {
              transform: scale(1) rotate(0deg);
            }
          }
          .animate-fire {
            animation: fire 1s infinite;
          }
          @keyframes shake {
            0% {
              transform: translateX(0);
            }
            20% {
              transform: translateX(-10px);
            }
            40% {
              transform: translateX(10px);
            }
            60% {
              transform: translateX(-10px);
            }
            80% {
              transform: translateX(10px);
            }
            100% {
              transform: translateX(0);
            }
          }
          .animate-shake {
            animation: shake 0.5s;
          }
          @keyframes pulse-timer {
            0% {
              box-shadow: 0 0 0 0 #f87171;
            }
            70% {
              box-shadow: 0 0 0 10px rgba(248, 113, 113, 0);
            }
            100% {
              box-shadow: 0 0 0 0 #f87171;
            }
          }
          .animate-pulse-timer {
            animation: pulse-timer 1s infinite;
            border: 2px solid #f87171;
          }
          @keyframes slide-left {
            0% {
              opacity: 1;
              transform: translateX(0);
            }
            100% {
              opacity: 0;
              transform: translateX(-100vw);
            }
          }
          .animate-slide-left {
            animation: slide-left 0.3s forwards;
          }
          @keyframes slide-right {
            0% {
              opacity: 1;
              transform: translateX(0);
            }
            100% {
              opacity: 0;
              transform: translateX(100vw);
            }
          }
          .animate-slide-right {
            animation: slide-right 0.3s forwards;
          }
        `}</style>
        {state.error && <p className="text-red-500">{state.error}</p>}

        {state.loading && <p className="text-blue-500">Loading...</p>}

        {/* Question Card with shake and slide animation */}
        {state.questions.length > 0 && !state.quizFinished && (
          <div>
            <QuestionCard
              question={state.questions[state.currentQuestionIndex]}
              questionIndex={state.currentQuestionIndex}
              totalQuestions={state.questions.length}
              selectedAnswer={state.selectedAnswer}
              onSelectAnswer={handleSelectAnswer}
              onNext={handleNext}
              onPrev={handlePrev}
              quizFinished={state.quizFinished}
            />
          </div>
        )}
        {/* Confetti/Trophy placeholder at end of quiz */}
        {state.quizFinished && (
          <div className="flex flex-col items-center justify-center mt-8">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
            <p className="text-lg mb-4">
              Your Score: <span className="font-bold">{displayedScore}</span>
            </p>
            {/* TODO: Add confetti animation here */}
            <Button onClick={() => window.location.reload()} className="mt-2">
              Play Again
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
