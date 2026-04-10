import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import testReducer from './testSlice';
import candidateExamReducer from './candidateExamSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tests: testReducer,
    candidateExam: candidateExamReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
