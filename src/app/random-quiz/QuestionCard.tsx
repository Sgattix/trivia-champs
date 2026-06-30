import React from "react";

interface QuestionCardProps {
  question: any;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswer?: string;
  onSelectAnswer: (answer: string) => void;
  onNext: () => void;
  onPrev: () => void;
  quizFinished?: boolean;
}

function shuffle(array: string[]) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => decodeURI(value));
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  onNext,
  onPrev,
  quizFinished,
}) => {
  const [shuffledAnswers, setShuffledAnswers] = React.useState<string[]>([]);

  React.useEffect(() => {
    const answers = [question.correct_answer, ...question.incorrect_answers];
    setShuffledAnswers(shuffle(answers));
  }, [question]);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl p-8 max-w-lg w-full mt-8 flex flex-col items-center animate-fadeInUp">
      <div className="w-full flex justify-between mb-2 text-xs text-gray-500">
        <span>Category: {decodeURI(question.category)}</span>
        <span>
          {questionIndex + 1} / {totalQuestions}
        </span>
      </div>
      <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
        {decodeURI(question.question)}
      </h2>
      <div className="flex flex-col gap-3 w-full">
        {shuffledAnswers.map((answer) => (
          <button
            key={answer}
            className={`px-4 py-2 rounded border text-base transition-all
              ${
                selectedAnswer === answer
                  ? answer === question.correct_answer
                    ? "bg-green-500 text-white border-green-500"
                    : "bg-red-500 text-white border-red-500"
                  : "bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-gray-700 border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200"
              }
              ${
                selectedAnswer
                  ? "opacity-70 cursor-not-allowed"
                  : "cursor-pointer"
              }
            `}
            onClick={() => !selectedAnswer && onSelectAnswer(answer)}
            disabled={!!selectedAnswer}
            aria-pressed={selectedAnswer === answer}
          >
            {decodeURI(answer)}
          </button>
        ))}
      </div>
      <div className="flex gap-4 mt-8 w-full justify-between">
        <button
          className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold disabled:opacity-50"
          onClick={onPrev}
          disabled={questionIndex === 0}
        >
          Previous
        </button>
        <button
          className="px-4 py-2 rounded bg-blue-500 text-white font-semibold disabled:opacity-50 cursor-pointer"
          onClick={onNext}
          disabled={questionIndex === totalQuestions - 1 || !selectedAnswer}
        >
          {questionIndex === totalQuestions - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;
