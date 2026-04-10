import { OnlineTest, Question } from '../store/testSlice';

// Mock Test Data
export const mockTestsData: OnlineTest[] = [
  {
    id: '1',
    title: 'Psychometric Test for Management Trainee Officer',
    totalCandidates: 10000,
    totalSlots: 3,
    questionSetCount: 3,
    questionType: 'MCQ',
    startTime: '2024-04-15T09:00:00',
    endTime: '2024-04-15T11:00:00',
    duration: 30,
    questions: [
      {
        id: 'q1',
        title: 'What is the Capital of Bangladesh?',
        type: 'radio',
        options: ['Dhaka', 'Chittagong', 'Rajshahi', 'Barisal'],
        correctAnswer: 'Dhaka',
        marks: 1,
      },
      {
        id: 'q2',
        title: 'What is the Capital of Bangladesh?',
        type: 'checkbox',
        options: ['Dhaka', 'Chittagong', 'Rajshahi', 'Barisal'],
        correctAnswer: 'Dhaka',
        marks: 1,
      },
    ],
    status: 'published',
    createdAt: '2024-04-10T10:00:00',
  },
  {
    id: '2',
    title: 'Psychometric Test for Management Trainee Officer',
    totalCandidates: 10000,
    totalSlots: 3,
    questionSetCount: 3,
    questionType: 'MCQ',
    startTime: '2024-04-16T09:00:00',
    endTime: '2024-04-16T11:00:00',
    duration: 30,
    questions: [],
    status: 'published',
    createdAt: '2024-04-10T10:00:00',
  },
  {
    id: '3',
    title: 'Psychometric Test for Management Trainee Officer',
    totalCandidates: 10000,
    totalSlots: 3,
    questionSetCount: 3,
    questionType: 'MCQ',
    startTime: '2024-04-17T09:00:00',
    endTime: '2024-04-17T11:00:00',
    duration: 30,
    questions: [],
    status: 'draft',
    createdAt: '2024-04-10T10:00:00',
  },
  {
    id: '4',
    title: 'Psychometric Test for Management Trainee Officer',
    totalCandidates: 10000,
    totalSlots: 3,
    questionSetCount: 3,
    questionType: 'MCQ',
    startTime: '2024-04-18T09:00:00',
    endTime: '2024-04-18T11:00:00',
    duration: 30,
    questions: [],
    status: 'published',
    createdAt: '2024-04-10T10:00:00',
  },
];

// Mock Candidates Data
export const mockCandidatesData = [
  { id: '1', name: 'John Doe', email: 'john.doe@example.com', status: 'completed' },
  { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', status: 'pending' },
  { id: '3', name: 'Bob Johnson', email: 'bob.johnson@example.com', status: 'completed' },
  { id: '4', name: 'Alice Brown', email: 'alice.brown@example.com', status: 'in-progress' },
  { id: '5', name: 'Charlie Wilson', email: 'charlie.wilson@example.com', status: 'pending' },
];

// Generate unique ID
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// Format date
export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Format time
export const formatTime = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Calculate result
export const calculateResult = (
  answers: Record<string, string | string[]>,
  questions: Question[]
): { score: number; totalMarks: number; percentage: number } => {
  let score = 0;
  let totalMarks = 0;

  questions.forEach((q) => {
    totalMarks += q.marks;

    const userAnswer = answers[q.id];
    if (userAnswer === q.correctAnswer) {
      score += q.marks;
    } else if (Array.isArray(q.correctAnswer) && Array.isArray(userAnswer)) {
      if (JSON.stringify(userAnswer.sort()) === JSON.stringify(q.correctAnswer.sort())) {
        score += q.marks;
      }
    }
  });

  return {
    score,
    totalMarks,
    percentage: (score / totalMarks) * 100,
  };
};
