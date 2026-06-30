const initialState = {
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  isQuizStarted: false,
  isQuizFinished: false,
  timer: 30,
  categories: [],
  selectedCategory: null,
  difficulty: "easy",
  totalQuestions: 10,
  errorMessage: "",
  loading: false,
  selectedAnswer: null,
};
export default initialState;
