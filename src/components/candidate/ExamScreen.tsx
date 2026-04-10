import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector, useExamTimer, useBehavioralTracking } from '../../hooks';
import {
  initializeExam,
  setCurrentQuestion,
  setAnswer,
  submitExam,
} from '../../store/candidateExamSlice';
import { Button, Card, CardBody } from '../shared';
import QuestionDisplay from './QuestionDisplay';
import ExamSidebar from './ExamSidebar';
import ExamSubmitModal from './ExamSubmitModal';

export const ExamScreen: React.FC = () => {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const test = useAppSelector((state) => state.tests.tests.find((t) => t.id === testId));
  const examState = useAppSelector((state) => state.candidateExam);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  const { timeRemaining, formattedTime, isTimeUp } = useExamTimer(
    test?.duration || 30,
    () => {
      dispatch(submitExam());
      setIsSubmitModalOpen(true);
    },
    !examState.isSubmitted
  );

  useBehavioralTracking();

  useEffect(() => {
    if (test && !examState.currentQuestionIndex) {
      dispatch(initializeExam(test.duration));
    }
  }, [test, dispatch, examState.currentQuestionIndex]);

  useEffect(() => {
    if (isTimeUp && !examState.isSubmitted) {
      dispatch(submitExam());
    }
  }, [isTimeUp, examState.isSubmitted, dispatch]);

  if (!test) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500 mb-4">Exam not found</p>
        <Button onClick={() => navigate('/candidate/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const currentQuestion = test.questions[examState.currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-900">
            {test.title}
          </h1>
          <div className="flex items-center gap-6">
            <div className={`text-lg font-bold ${
              timeRemaining < 300 ? 'text-red-600' : 'text-gray-900'
            }`}>
              ⏱️ {formattedTime}
            </div>
            <Button
              variant="primary"
              onClick={() => setIsSubmitModalOpen(true)}
            >
              Submit Exam
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6 flex gap-6">
        {/* Questions Content */}
        <div className="flex-1">
          {currentQuestion ? (
            <Card>
              <CardBody>
                <QuestionDisplay
                  question={currentQuestion}
                  questionNumber={examState.currentQuestionIndex + 1}
                  totalQuestions={test.questions.length}
                  userAnswer={examState.answers[currentQuestion.id]}
                  onAnswerChange={(answer) => {
                    dispatch(
                      setAnswer({ questionId: currentQuestion.id, answer })
                    );
                  }}
                />

                {/* Navigation Buttons */}
                <div className="flex gap-3 justify-between mt-8 pt-6 border-t border-gray-200">
                  <Button
                    variant="secondary"
                    disabled={examState.currentQuestionIndex === 0}
                    onClick={() =>
                      dispatch(setCurrentQuestion(examState.currentQuestionIndex - 1))
                    }
                  >
                    ← Previous
                  </Button>

                  <Button
                    variant="primary"
                    disabled={
                      examState.currentQuestionIndex === test.questions.length - 1
                    }
                    onClick={() =>
                      dispatch(setCurrentQuestion(examState.currentQuestionIndex + 1))
                    }
                  >
                    Next →
                  </Button>
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card className="text-center py-12">
              <p className="text-gray-500">No questions available</p>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <ExamSidebar
          questions={test.questions}
          currentQuestionIndex={examState.currentQuestionIndex}
          answeredQuestions={Object.keys(examState.answers)}
          onSelectQuestion={(index) => dispatch(setCurrentQuestion(index))}
        />
      </div>

      {/* Submit Modal */}
      <ExamSubmitModal
        isOpen={isSubmitModalOpen}
        onConfirm={() => {
          dispatch(submitExam());
          navigate('/candidate/result', { state: { testId } });
        }}
        onCancel={() => setIsSubmitModalOpen(false)}
        totalQuestions={test.questions.length}
        answeredQuestions={Object.keys(examState.answers).length}
      />
    </div>
  );
};
