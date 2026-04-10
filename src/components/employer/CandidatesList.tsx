import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { Card, CardBody, CardHeader, Button, Pagination } from '../shared';
import { mockCandidatesData } from '../../utils';

const CANDIDATES_PER_PAGE = 10;

export const CandidatesList: React.FC = () => {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();
  const test = useAppSelector((state) =>
    state.tests.tests.find((t) => t.id === testId)
  );
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedCandidates = useMemo(() => {
    const startIndex = (currentPage - 1) * CANDIDATES_PER_PAGE;
    return mockCandidatesData.slice(startIndex, startIndex + CANDIDATES_PER_PAGE);
  }, [currentPage]);

  if (!test) {
    return (
      <div className="p-6">
        <p className="text-gray-500">Test not found</p>
        <Button onClick={() => navigate('/employer/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <Button
          variant="secondary"
          onClick={() => navigate('/employer/dashboard')}
          className="mb-4"
        >
          ← Back to Dashboard
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">{test.title}</h1>
        <p className="text-gray-600 mt-2">View and manage candidate submissions</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <p className="text-gray-600 text-sm">Total Candidates</p>
          <p className="text-3xl font-bold text-primary-600">{test.totalCandidates}</p>
        </Card>
        <Card className="text-center">
          <p className="text-gray-600 text-sm">Questions</p>
          <p className="text-3xl font-bold text-primary-600">{test.questions.length}</p>
        </Card>
        <Card className="text-center">
          <p className="text-gray-600 text-sm">Test Slots</p>
          <p className="text-3xl font-bold text-primary-600">{test.totalSlots}</p>
        </Card>
        <Card className="text-center">
          <p className="text-gray-600 text-sm">Duration</p>
          <p className="text-3xl font-bold text-primary-600">{test.duration}m</p>
        </Card>
      </div>

      {/* Candidates Table */}
      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 font-semibold text-gray-900">#</th>
                  <th className="text-left py-3 font-semibold text-gray-900">Name</th>
                  <th className="text-left py-3 font-semibold text-gray-900">Email</th>
                  <th className="text-left py-3 font-semibold text-gray-900">Status</th>
                  <th className="text-left py-3 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCandidates.map((candidate, index) => (
                  <tr key={candidate.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 text-gray-600">
                      {(currentPage - 1) * CANDIDATES_PER_PAGE + index + 1}
                    </td>
                    <td className="py-3 text-gray-900 font-medium">{candidate.name}</td>
                    <td className="py-3 text-gray-600">{candidate.email}</td>
                    <td className="py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          candidate.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : candidate.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {candidate.status.charAt(0).toUpperCase() + candidate.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3">
                      <Button variant="outline" size="sm">
                        View Result
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            total={mockCandidatesData.length}
            pageSize={CANDIDATES_PER_PAGE}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </CardBody>
      </Card>
    </div>
  );
};
