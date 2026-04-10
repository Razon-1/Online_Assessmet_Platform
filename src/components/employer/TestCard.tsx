import React from 'react';
import { useNavigate } from 'react-router-dom';
import { OnlineTest } from '../../store/testSlice';
import { Card, CardBody, CardHeader, Button } from '../shared';

interface TestCardProps {
  test: OnlineTest;
}

const TestCard: React.FC<TestCardProps> = ({ test }) => {
  const navigate = useNavigate();

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <h3 className="text-lg font-semibold text-gray-900">{test.title}</h3>
      </CardHeader>
      <CardBody className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center bg-blue-100 rounded-full">
              <span className="text-sm font-semibold text-blue-600">👥</span>
            </div>
            <div>
              <p className="text-gray-600 text-xs">Candidates</p>
              <p className="font-semibold text-gray-900">{test.totalCandidates.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center bg-green-100 rounded-full">
              <span className="text-sm font-semibold text-green-600">❓</span>
            </div>
            <div>
              <p className="text-gray-600 text-xs">Question Set</p>
              <p className="font-semibold text-gray-900">{test.questionSetCount}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center bg-purple-100 rounded-full">
              <span className="text-sm font-semibold text-purple-600">🎯</span>
            </div>
            <div>
              <p className="text-gray-600 text-xs">Exam Slots</p>
              <p className="font-semibold text-gray-900">{test.totalSlots}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center bg-orange-100 rounded-full">
              <span className="text-sm font-semibold text-orange-600">⏱️</span>
            </div>
            <div>
              <p className="text-gray-600 text-xs">Duration</p>
              <p className="font-semibold text-gray-900">{test.duration} min</p>
            </div>
          </div>
        </div>
      </CardBody>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => navigate(`/employer/test/${test.id}/candidates`)}
        >
          View Candidates
        </Button>
      </div>
    </Card>
  );
};

export default TestCard;
