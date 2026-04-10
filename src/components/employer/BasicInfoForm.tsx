import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { basicInfoSchema, BasicInfoFormData } from '../../utils';

interface BasicInfoFormProps {
  onSubmit: (data: BasicInfoFormData) => void;
  initialData?: BasicInfoFormData;
  isLoading?: boolean;
}

export const BasicInfoForm: React.FC<BasicInfoFormProps> = ({
  onSubmit,
  initialData,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BasicInfoFormData>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Online Test Title */}
      <div style={{ marginBottom: '24px' }}>
        <label
          style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: 500,
            color: '#374151',
            marginBottom: '8px',
          }}
        >
          Online Test Title<span style={{ color: '#ef4444' }}>*</span>
        </label>
        <input
          placeholder="Enter online test title"
          {...register('title')}
          style={{
            width: '100%',
            padding: '12px',
            border: errors.title ? '1px solid #ef4444' : '1px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            outline: 'none',
            transition: 'all 0.2s',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = errors.title ? '#ef4444' : '#6366f1';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = errors.title ? '#ef4444' : '#e5e7eb';
          }}
        />
        {errors.title && (
          <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
            {errors.title.message}
          </span>
        )}
      </div>

      {/* Total Candidates & Total Slots */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
              marginBottom: '8px',
            }}
          >
            Total Candidates<span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            placeholder="Enter total candidates"
            type="number"
            {...register('totalCandidates')}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.totalCandidates ? '1px solid #ef4444' : '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          />
          {errors.totalCandidates && (
            <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              {errors.totalCandidates.message}
            </span>
          )}
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
              marginBottom: '8px',
            }}
          >
            Total Slots<span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            placeholder="Enter total slots"
            type="number"
            {...register('totalSlots')}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.totalSlots ? '1px solid #ef4444' : '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          />
          {errors.totalSlots && (
            <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              {errors.totalSlots.message}
            </span>
          )}
        </div>
      </div>

      {/* Total Question Set & Question Type */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
              marginBottom: '8px',
            }}
          >
            Total Question Set<span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            {...register('questionSetCount')}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.questionSetCount ? '1px solid #ef4444' : '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          >
            <option value="">Select total question set</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          {errors.questionSetCount && (
            <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              {errors.questionSetCount.message}
            </span>
          )}
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
              marginBottom: '8px',
            }}
          >
            Question Type<span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            {...register('questionType')}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.questionType ? '1px solid #ef4444' : '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          >
            <option value="">Select question type</option>
            <option value="mcq">MCQ</option>
            <option value="checkbox">Checkbox</option>
            <option value="text">Text</option>
            <option value="mixed">Mixed</option>
          </select>
          {errors.questionType && (
            <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              {errors.questionType.message}
            </span>
          )}
        </div>
      </div>

      {/* Start Time, End Time & Duration */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
              marginBottom: '8px',
            }}
          >
            Start Time<span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="datetime-local"
            {...register('startTime')}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.startTime ? '1px solid #ef4444' : '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          />
          {errors.startTime && (
            <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              {errors.startTime.message}
            </span>
          )}
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
              marginBottom: '8px',
            }}
          >
            End Time<span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="datetime-local"
            {...register('endTime')}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.endTime ? '1px solid #ef4444' : '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          />
          {errors.endTime && (
            <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              {errors.endTime.message}
            </span>
          )}
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
              marginBottom: '8px',
            }}
          >
            Duration<span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            placeholder="Duration in minutes"
            type="number"
            {...register('duration')}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.duration ? '1px solid #ef4444' : '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          />
          {errors.duration && (
            <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>
              {errors.duration.message}
            </span>
          )}
        </div>
      </div>

      {/* Buttons */}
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
          type="submit"
          disabled={isLoading}
          style={{
            padding: '10px 24px',
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: 'Inter, sans-serif',
            opacity: isLoading ? 0.7 : 1,
          }}
        >
          {isLoading ? 'Saving...' : 'Save & Continue'}
        </button>
      </div>
    </form>
  );
};
