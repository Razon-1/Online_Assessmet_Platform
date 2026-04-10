import { z } from 'zod';

// Auth Validation Schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Create Test Validation Schemas
export const basicInfoSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  totalCandidates: z.coerce
    .number()
    .min(1, 'Must have at least 1 candidate'),
  totalSlots: z.coerce.number().min(1, 'Must have at least 1 slot'),
  questionSetCount: z.coerce.number().min(1, 'Must have at least 1 question'),
  questionType: z.enum(['mcq', 'checkbox', 'text', 'mixed'], {
    errorMap: () => ({ message: 'Select a valid question type' }),
  }),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  duration: z.coerce.number().min(1, 'Duration must be at least 1 minute'),
});

export type BasicInfoFormData = z.infer<typeof basicInfoSchema>;

export const questionSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(5, 'Question must be at least 5 characters'),
  type: z.enum(['checkbox', 'radio', 'text']),
  options: z.array(z.string().min(1, 'Option cannot be empty')).optional(),
  correctAnswer: z.string().or(z.array(z.string())).optional(),
  marks: z.coerce.number().min(1, 'Marks must be at least 1'),
});

export type QuestionFormData = z.infer<typeof questionSchema>;

// Candidate Exam Validation
export const answerSchema = z.object({
  questionId: z.string(),
  answer: z.string().or(z.array(z.string())),
});

export type AnswerData = z.infer<typeof answerSchema>;
