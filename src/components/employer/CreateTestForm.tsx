import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { addTest, setCurrentTest } from '../../store/testSlice';
import { generateId } from '../../utils';
import { BasicInfoForm } from './BasicInfoForm';
import { QuestionsSetsForm } from './QuestionsSetsForm';

type FormStep = 'basic-info' | 'questions';

export const CreateTestForm: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const currentTest = useAppSelector((state) => state.tests.currentTest);
  const [step, setStep] = useState<FormStep>('basic-info');

  const handleBasicInfoSubmit = (data: any) => {
    const test = {
      id: generateId(),
      ...data,
      questions: [],
      status: 'draft' as const,
      createdAt: new Date().toISOString(),
    };
    dispatch(setCurrentTest(test));
    setStep('questions');
  };

  const handleQuestionsComplete = () => {
    if (currentTest) {
      dispatch(addTest(currentTest));
      navigate('/employer/dashboard');
    }
  };

  return (
    <div style={{ padding: '30px', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Progress Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '30px',
            marginBottom: '40px',
            alignItems: 'center',
          }}
        >
          {/* Step 1 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                backgroundColor: step === 'basic-info' ? '#6366f1' : '#d1d5db',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '18px',
              }}
            >
              1
            </div>
            <span
              style={{
                fontSize: '16px',
                fontWeight: 500,
                color: '#374151',
              }}
            >
              Basic Info
            </span>
          </div>

          {/* Divider */}
          <div
            style={{
              height: '2px',
              flex: 1,
              backgroundColor: '#e5e7eb',
            }}
          ></div>

          {/* Step 2 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                backgroundColor: step === 'questions' ? '#6366f1' : '#d1d5db',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '18px',
              }}
            >
              2
            </div>
            <span
              style={{
                fontSize: '16px',
                fontWeight: 500,
                color: '#374151',
              }}
            >
              Questions Sets
            </span>
          </div>
        </div>

        {/* Form Content */}
        <div
          style={{
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '30px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
          }}
        >
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 700,
              marginBottom: '30px',
              color: '#1f2937',
            }}
          >
            {step === 'basic-info' ? 'Basic Information' : 'Add Question Sets'}
          </h2>

          {step === 'basic-info' && (
            <BasicInfoForm
              onSubmit={handleBasicInfoSubmit}
              initialData={currentTest || undefined}
            />
          )}
          {step === 'questions' && (
            <QuestionsSetsForm onComplete={handleQuestionsComplete} />
          )}
        </div>
      </div>
    </div>
  );
};
