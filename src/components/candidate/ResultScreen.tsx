import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { calculateResult } from '../../utils';
import { Card, CardBody, Button } from '../shared';

export const ResultScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { testId } = location.state || {};

  const test = useAppSelector((state) => state.tests.tests.find((t) => t.id === testId));
  const examState = useAppSelector((state) => state.candidateExam);

  if (!test) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500 mb-4">Test results not found</p>
        <Button onClick={() => navigate('/candidate/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const result = calculateResult(examState.answers, test.questions);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Result Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Exam Submitted!</h1>
          <p className="text-gray-600">Your exam has been successfully submitted</p>
        </div>

        {/* Score Card */}
        <Card className="mb-8">
          <CardBody className="text-center py-12">
            <div className="mb-6">
              <div className="text-6xl font-bold text-primary-600 mb-2">
                {result.score}/{result.totalMarks}
              </div>
              <p className="text-2xl font-semibold text-gray-900 mb-4">
                {result.percentage.toFixed(2)}%
              </p>
              <div className={`inline-block px-6 py-2 rounded-full text-white font-bold ${
                result.percentage >= 70
                  ? 'bg-green-500'
                  : result.percentage >= 50
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}>
                {result.percentage >= 70
                  ? '✓ Passed'
                  : result.percentage >= 50
                  ? '⚠ Marginal'
                  : '✗ Failed'}
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Result Details */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card>
            <CardBody className="text-center py-6">
              <p className="text-gray-600 text-sm mb-2">Total Questions</p>
              <p className="text-3xl font-bold text-gray-900">{test.questions.length}</p>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="text-center py-6">
              <p className="text-gray-600 text-sm mb-2">Correct Answers</p>
              <p className="text-3xl font-bold text-green-600">
                {Object.keys(examState.answers).length}
              </p>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="text-center py-6">
              <p className="text-gray-600 text-sm mb-2">Unanswered</p>
              <p className="text-3xl font-bold text-red-600">
                {test.questions.length - Object.keys(examState.answers).length}
              </p>
            </CardBody>
          </Card>
        </div>

        {/* Behavioral Warnings */}
        <Card className="mb-8 border-yellow-200 bg-yellow-50">
          <CardBody>
            <h3 className="font-semibold text-gray-900 mb-3">Exam Activity Report</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>✓ Tab Switches: {examState.tabSwitchCount}</p>
              <p>✓ Fullscreen Exits: {examState.fullscreenExited ? 1 : 0}</p>
            </div>
            {examState.tabSwitchCount > 0 && (
              <p className="text-yellow-700 text-sm mt-3">
                ⚠️ Multiple tab switches were detected during the exam.
              </p>
            )}
          </CardBody>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={() => navigate('/candidate/dashboard')}
          >
            Back to Dashboard
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={() => window.print()}
          >
            Download Certificate
          </Button>
        </div>
      </div>
    </div>
  );
};
