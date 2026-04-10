import React from 'react';
import { Question } from '../../store/testSlice';

interface QuestionItemProps {
  question: Question;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
}

const QuestionItem: React.FC<QuestionItemProps> = ({
  question,
  index,
  onEdit,
  onDelete,
}) => {
  const getQuestionTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      radio: 'MCQ | 1 P',
      checkbox: 'Checkbox',
      text: 'Text',
    };
    return labels[type] || type;
  };

  return (
    <div
      style={{
        backgroundColor: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        transition: 'all 0.2s',
        fontFamily: 'Inter, sans-serif',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              backgroundColor: '#f3f4f6',
              borderRadius: '50%',
              fontSize: '13px',
              fontWeight: 600,
              color: '#6b7280',
            }}
          >
            {index}
          </div>
          <div style={{ flex: 1 }}>
            <h4
              style={{
                fontWeight: 600,
                color: '#1f2937',
                fontSize: '14px',
                marginBottom: '8px',
              }}
            >
              {question.title}
            </h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span
                style={{
                  fontSize: '12px',
                  backgroundColor: '#dbeafe',
                  color: '#1d4ed8',
                  padding: '4px 12px',
                  borderRadius: '16px',
                }}
              >
                {getQuestionTypeLabel(question.type)}
              </span>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>
                Characters: {question.correctAnswer?.toString().length || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={onEdit}
          style={{
            padding: '6px 12px',
            backgroundColor: '#f3f4f6',
            color: '#374151',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 500,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          style={{
            padding: '6px 12px',
            backgroundColor: '#fee2e2',
            color: '#dc2626',
            border: '1px solid #fca5a5',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 500,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Remove from Exam
        </button>
      </div>
    </div>
  );
};

export default QuestionItem;
