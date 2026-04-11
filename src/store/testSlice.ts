import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Question {
  id: string;
  title: string;
  type: 'checkbox' | 'radio' | 'text';
  options?: string[];
  correctAnswer?: string | string[];
  marks: number;
}

export interface OnlineTest {
  id: string;
  title: string;
  totalCandidates: number;
  totalSlots: number;
  questionSetCount: number;
  questionType: 'mcq' | 'checkbox' | 'text' | 'mixed';
  startTime: string;
  endTime: string;
  duration: number;
  questions: Question[];
  status: 'draft' | 'published' | 'completed';
  createdAt: string;
}

interface TestState {
  tests: OnlineTest[];
  currentTest: OnlineTest | null;
  loading: boolean;
  error: string | null;
}

const initialState: TestState = {
  tests: [],
  currentTest: null,
  loading: false,
  error: null,
};

const testSlice = createSlice({
  name: 'tests',
  initialState,
  reducers: {
    setTests: (state, action: PayloadAction<OnlineTest[]>) => {
      state.tests = action.payload;
    },
    addTest: (state, action: PayloadAction<OnlineTest>) => {
      state.tests.push(action.payload);
    },
    updateTest: (state, action: PayloadAction<OnlineTest>) => {
      const index = state.tests.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tests[index] = action.payload;
      }
    },
    deleteTest: (state, action: PayloadAction<string>) => {
      state.tests = state.tests.filter(t => t.id !== action.payload);
    },
    setCurrentTest: (state, action: PayloadAction<OnlineTest | null>) => {
      state.currentTest = action.payload;
    },
    addQuestion: (state, action: PayloadAction<Question>) => {
      if (state.currentTest) {
        state.currentTest.questions.push(action.payload);
      }
    },
    updateQuestion: (state, action: PayloadAction<Question>) => {
      if (state.currentTest) {
        const index = state.currentTest.questions.findIndex(q => q.id === action.payload.id);
        if (index !== -1) {
          state.currentTest.questions[index] = action.payload;
        }
      }
    },
    deleteQuestion: (state, action: PayloadAction<string>) => {
      if (state.currentTest) {
        state.currentTest.questions = state.currentTest.questions.filter(q => q.id !== action.payload);
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setTests,
  addTest,
  updateTest,
  deleteTest,
  setCurrentTest,
  addQuestion,
  updateQuestion,
  deleteQuestion,
  setLoading,
  setError,
} = testSlice.actions;

export default testSlice.reducer;
