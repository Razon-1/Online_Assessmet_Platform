import React from 'react';
import { useNavigate } from 'react-router-dom';
import { OnlineTest } from '../../store/testSlice';
import { Card, CardBody, CardHeader, Button } from '../shared';

interface ExamCardProps {
  test: OnlineTest;
}

const ExamCard: React.FC<ExamCardProps> = ({ test }) => {
  const navigate = useNavigate();

  return (
    <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
      <CardHeader>
        <h3 className="text-lg font-semibold text-gray-900">{test.title}</h3>
      </CardHeader>
      <CardBody className="space-y-3 flex-1">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600 text-sm">Duration</span>
            <span className="font-semibold text-gray-900">{test.duration} minutes</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600 text-sm">Questions</span>
            <span className="font-semibold text-gray-900">{test.questions.length}</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600 text-sm">Negative Marking</span>
            <span className="font-semibold text-gray-900">-0.25</span>
          </div>
        </div>
      </CardBody>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <Button
          variant="primary"
          className="w-full"
          onClick={() => navigate(`/candidate/exam/${test.id}`)}
        >
          Start Exam
        </Button>
      </div>
    </Card>
  );
};

export default ExamCard;
