import React from 'react';
import { Question } from '../../store/testSlice';
import { Card, CardBody } from '../shared';

interface ExamSidebarProps {
  questions: Question[];
  currentQuestionIndex: number;
  answeredQuestions: string[];
  onSelectQuestion: (index: number) => void;
}

const ExamSidebar: React.FC<ExamSidebarProps> = ({
  questions,
  currentQuestionIndex,
  answeredQuestions,
  onSelectQuestion,
}) => {
  return (
    <div className="w-80">
      <Card className="sticky top-20">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Questions</h3>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <span className="text-gray-600">Not Answered</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-gray-600">Answered</span>
            </div>
          </div>
        </div>

        <CardBody>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((question, index) => (
              <button
                key={question.id}
                onClick={() => onSelectQuestion(index)}
                className={`w-10 h-10 rounded flex items-center justify-center font-semibold transition-all ${
                  index === currentQuestionIndex
                    ? 'bg-primary-600 text-white ring-2 ring-primary-300'
                    : answeredQuestions.includes(question.id)
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-300 text-gray-900 hover:bg-gray-400'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default ExamSidebar;
