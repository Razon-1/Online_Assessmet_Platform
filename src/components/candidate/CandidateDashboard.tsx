import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { setTests } from '../../store/testSlice';
import { mockTestsData } from '../../utils';
import { Button, Card, Pagination } from '../shared';
import ExamCard from './ExamCard';

const EXAMS_PER_PAGE = 6;

export const CandidateDashboard: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const tests = useAppSelector((state) => state.tests.tests);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  React.useEffect(() => {
    if (tests.length === 0) {
      dispatch(setTests(mockTestsData));
    }
  }, [dispatch, tests.length]);

  const filteredTests = useMemo(() => {
    return tests.filter(
      (test) =>
        test.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        test.status === 'published'
    );
  }, [tests, searchQuery]);

  const paginatedTests = useMemo(() => {
    const startIndex = (currentPage - 1) * EXAMS_PER_PAGE;
    return filteredTests.slice(startIndex, startIndex + EXAMS_PER_PAGE);
  }, [filteredTests, currentPage]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Online Tests</h1>
        <p className="text-gray-600 mt-1">Available exams for you</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by exam title"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {/* Exams Grid */}
      {paginatedTests.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginatedTests.map((test) => (
              <ExamCard key={test.id} test={test} />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            total={filteredTests.length}
            pageSize={EXAMS_PER_PAGE}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <Card className="text-center py-12">
          <p className="text-gray-600">No exams available yet.</p>
        </Card>
      )}
    </div>
  );
};
