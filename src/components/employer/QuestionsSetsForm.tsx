import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { addQuestion, updateQuestion, deleteQuestion } from '../../store/testSlice';
import { Button, Modal } from '../shared';
import QuestionFormModal from './QuestionFormModal';
import QuestionItem from './QuestionItem';

export const QuestionsSetsForm: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const dispatch = useAppDispatch();
  const currentTest = useAppSelector((state) => state.tests.currentTest);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<any>(null);

  const handleAddQuestion = (data: any) => {
    if (editingQuestion) {
      dispatch(updateQuestion({ ...editingQuestion, ...data }));
      setEditingQuestion(null);
    } else {
      dispatch(addQuestion({ id: Date.now().toString(), ...data }));
    }
    setIsModalOpen(false);
  };

  const handleEditQuestion = (question: any) => {
    setEditingQuestion(question);
    setIsModalOpen(true);
  };

  const handleDeleteQuestion = (id: string) => {
    if (confirm('Are you sure you want to delete this question?')) {
      dispatch(deleteQuestion(id));
    }
  };

  return (
    <div>
      {/* Questions List */}
      <div style={{ marginBottom: '24px' }}>
        {currentTest?.questions && currentTest.questions.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {currentTest.questions.map((question, index) => (
              <QuestionItem
                key={question.id}
                question={question}
                index={index + 1}
                onEdit={() => handleEditQuestion(question)}
                onDelete={() => handleDeleteQuestion(question.id)}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '32px',
              backgroundColor: '#f9fafb',
              borderRadius: '8px',
            }}
          >
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              No questions added yet. Click the button below to add your first question.
            </p>
          </div>
        )}
      </div>

      {/* Add Question Button */}
      <button
        onClick={() => {
          setEditingQuestion(null);
          setIsModalOpen(true);
        }}
        style={{
          width: '100%',
          padding: '12px',
          background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 600,
          marginBottom: '24px',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        Add Question
      </button>

      {/* Questions Form Modal */}
      <QuestionFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingQuestion(null);
        }}
        onSubmit={handleAddQuestion}
        initialData={editingQuestion}
      />

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={() => window.history.back()}
          style={{
            padding: '10px 24px',
            backgroundColor: '#e5e7eb',
            color: '#374151',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 500,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onComplete}
          disabled={!currentTest?.questions || currentTest.questions.length === 0}
          style={{
            padding: '10px 24px',
            background:
              currentTest?.questions && currentTest.questions.length > 0
                ? 'linear-gradient(135deg, #6366f1, #4f46e5)'
                : '#d1d5db',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor:
              currentTest?.questions && currentTest.questions.length > 0
                ? 'pointer'
                : 'not-allowed',
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Complete
        </button>
      </div>
    </div>
  );
};
