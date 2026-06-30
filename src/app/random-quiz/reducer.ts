const reducer = (state, action) => {
  switch (action.type) {
    case "START_QUIZ":
      return {
        ...state,
        quizStarted: true,
        quizFinished: false,
        currentQuestionIndex: 0,
        loading: true,
        score: 0,
        error: undefined,
        totalTime: 0,
        questionTime: 0,
        timerActive: false,
      };
    case "SET_QUESTIONS":
      return {
        ...state,
        questions: action.questions,
        loading: false,
        error: undefined,
        timerActive: true,
        questionTime: 0,
        totalTime: 0,
      };
    case "SELECT_ANSWER": {
      // Calculate points based on difficulty and time left
      const question = state.questions[state.currentQuestionIndex];
      let basePoints = 1000;
      if (question.difficulty === "medium") basePoints = 1500;
      if (question.difficulty === "hard") basePoints = 2000;
      // Assume max 20 seconds per question
      const timeBonus = Math.max(0, 20 - state.questionTime);
      const points =
        action.payload === question.correct_answer
          ? basePoints + timeBonus * 10
          : 0;
      return {
        ...state,
        selectedAnswer: action.payload,
        score: state.score + points,
        timerActive: false,
      };
    }
    case "NEXT_QUESTION": {
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex + 1,
        selectedAnswer: null,
        questionTime: 0,
        timerActive: true,
      };
    }
    case "PREV_QUESTION": {
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex - 1,
        selectedAnswer: null,
        questionTime: 0,
        timerActive: true,
      };
    }
    case "TICK": {
      // TICK is dispatched every second
      return {
        ...state,
        questionTime: state.questionTime + 1,
        totalTime: state.totalTime + 1,
      };
    }
    case "FETCH_ERROR":
      return {
        ...state,
        error: action.error,
      };
    case "FINISH_QUIZ":
      return { ...state, quizFinished: true };
    default:
      return state;
  }
};
export default reducer;
