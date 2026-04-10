import React from 'react';
import { Modal, Button } from '../shared';

interface ExamSubmitModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  totalQuestions: number;
  answeredQuestions: number;
}

const ExamSubmitModal: React.FC<ExamSubmitModalProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  totalQuestions,
  answeredQuestions,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title="Submit Exam" size="sm">
      <div className="space-y-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 font-medium text-sm">
            ⚠️ You have answered {answeredQuestions} out of {totalQuestions} questions.
          </p>
        </div>

        <p className="text-gray-600">
          Are you sure you want to submit your exam? You cannot redo the exam after submission.
        </p>

        <div className="flex gap-3 bg-gray-100 p-4 rounded-lg">
          <div className="flex-1">
            <p className="text-gray-600 text-sm">Total Questions</p>
            <p className="text-2xl font-bold">{totalQuestions}</p>
          </div>
          <div className="flex-1">
            <p className="text-gray-600 text-sm">Answered</p>
            <p className="text-2xl font-bold text-green-600">{answeredQuestions}</p>
          </div>
          <div className="flex-1">
            <p className="text-gray-600 text-sm">Unanswered</p>
            <p className="text-2xl font-bold text-red-600">
              {totalQuestions - answeredQuestions}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={onCancel}>
            Continue Exam
          </Button>
          <Button variant="primary" className="flex-1" onClick={onConfirm}>
            Submit Now
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ExamSubmitModal;
