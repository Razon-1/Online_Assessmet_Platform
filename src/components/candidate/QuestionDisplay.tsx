import React from 'react';
import { Question } from '../../store/testSlice';
import { Input, Textarea } from '../shared';

interface QuestionDisplayProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  userAnswer?: string | string[];
  onAnswerChange: (answer: string | string[]) => void;
}

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({
  question,
  questionNumber,
  totalQuestions,
  userAnswer,
  onAnswerChange,
}) => {
  const handleRadioChange = (value: string) => {
    onAnswerChange(value);
  };

  const handleCheckboxChange = (value: string, checked: boolean) => {
    const currentAnswers = Array.isArray(userAnswer) ? userAnswer : [];
    if (checked) {
      onAnswerChange([...currentAnswers, value]);
    } else {
      onAnswerChange(currentAnswers.filter((a) => a !== value));
    }
  };

  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900 flex-1">
            Question {questionNumber}
          </h3>
          <span className="text-sm font-medium text-gray-600 ml-4">
            Score: {question.marks}
          </span>
        </div>
        <p className="text-gray-600 text-sm">
          {questionNumber} of {totalQuestions}
        </p>
      </div>

      {/* Question Content */}
      <div className="text-lg text-gray-900 font-medium">
        {question.title}
      </div>

      {/* Answer Options */}
      <div className="space-y-3">
        {question.type === 'radio' && question.options ? (
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <label
                key={index}
                className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option}
                  checked={userAnswer === option}
                  onChange={(e) => handleRadioChange(e.target.value)}
                  className="w-4 h-4 text-primary-600"
                />
                <span className="ml-3 text-gray-900">{option}</span>
              </label>
            ))}
          </div>
        ) : question.type === 'checkbox' && question.options ? (
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <label
                key={index}
                className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  value={option}
                  checked={
                    Array.isArray(userAnswer) && userAnswer.includes(option)
                  }
                  onChange={(e) =>
                    handleCheckboxChange(e.target.value, e.target.checked)
                  }
                  className="w-4 h-4 text-primary-600 rounded"
                />
                <span className="ml-3 text-gray-900">{option}</span>
              </label>
            ))}
          </div>
        ) : question.type === 'text' ? (
          <Textarea
            placeholder="Enter your answer here"
            value={Array.isArray(userAnswer) ? '' : (userAnswer || '')}
            onChange={(e) => onAnswerChange(e.target.value)}
            rows={5}
          />
        ) : null}
      </div>
    </div>
  );
};

export default QuestionDisplay;
