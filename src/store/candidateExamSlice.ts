import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CandidateExamState {
  currentQuestionIndex: number;
  answers: Record<string, string | string[]>;
  timeRemaining: number;
  isSubmitted: boolean;
  tabSwitchCount: number;
  fullscreenExited: boolean;
}

const initialState: CandidateExamState = {
  currentQuestionIndex: 0,
  answers: {},
  timeRemaining: 0,
  isSubmitted: false,
  tabSwitchCount: 0,
  fullscreenExited: false,
};

const candidateExamSlice = createSlice({
  name: 'candidateExam',
  initialState,
  reducers: {
    initializeExam: (state, action: PayloadAction<number>) => {
      state.timeRemaining = action.payload;
      state.currentQuestionIndex = 0;
      state.answers = {};
      state.isSubmitted = false;
      state.tabSwitchCount = 0;
      state.fullscreenExited = false;
    },
    setCurrentQuestion: (state, action: PayloadAction<number>) => {
      state.currentQuestionIndex = action.payload;
    },
    setAnswer: (
      state,
      action: PayloadAction<{ questionId: string; answer: string | string[] }>
    ) => {
      state.answers[action.payload.questionId] = action.payload.answer;
    },
    decrementTime: (state) => {
      if (state.timeRemaining > 0) {
        state.timeRemaining -= 1;
      }
    },
    setTimeRemaining: (state, action: PayloadAction<number>) => {
      state.timeRemaining = action.payload;
    },
    incrementTabSwitch: (state) => {
      state.tabSwitchCount += 1;
    },
    setFullscreenExited: (state, action: PayloadAction<boolean>) => {
      state.fullscreenExited = action.payload;
    },
    submitExam: (state) => {
      state.isSubmitted = true;
    },
    resetExam: (_state) => {
      return initialState;
    },
  },
});

export const {
  initializeExam,
  setCurrentQuestion,
  setAnswer,
  decrementTime,
  setTimeRemaining,
  incrementTabSwitch,
  setFullscreenExited,
  submitExam,
  resetExam,
} = candidateExamSlice.actions;

export default candidateExamSlice.reducer;
