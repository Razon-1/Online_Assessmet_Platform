import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { setTests } from '../../store/testSlice';
import { mockTestsData } from '../../utils';

const TESTS_PER_PAGE = 8;

export const EmployerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const tests = useAppSelector((state) => state.tests.tests);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize tests on first load
  React.useEffect(() => {
    if (tests.length === 0) {
      dispatch(setTests(mockTestsData));
    }
  }, [dispatch, tests.length]);

  const filteredTests = useMemo(() => {
    return tests.filter((test) =>
      test.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tests, searchQuery]);

  const paginatedTests = useMemo(() => {
    const startIndex = (currentPage - 1) * TESTS_PER_PAGE;
    return filteredTests.slice(startIndex, startIndex + TESTS_PER_PAGE);
  }, [filteredTests, currentPage]);

  const totalPages = Math.ceil(filteredTests.length / TESTS_PER_PAGE);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  return (
    <div
      style={{
        flex: 1,
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <h3
          style={{
            fontSize: '18px',
            color: '#374151',
            fontWeight: 500,
          }}
        >
          Online Tests
        </h3>

        <div
          style={{
            display: 'flex',
            gap: '15px',
            alignItems: 'center',
          }}
        >
          {/* Search Box */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #c7d2fe',
              borderRadius: '8px',
              padding: '8px 12px',
              width: '350px',
              backgroundColor: '#fff',
            }}
          >
            <input
              type="text"
              placeholder="Search by exam title"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                flex: 1,
                fontSize: '13px',
                fontFamily: 'Inter, sans-serif',
              }}
            />
            <span style={{ fontSize: '16px', cursor: 'pointer' }}>🔍</span>
          </div>

          {/* Create Button */}
          <button
            onClick={() => navigate('/employer/create-test')}
            style={{
              background: 'linear-gradient(90deg, #7c3aed, #4f46e5)',
              color: '#fff',
              padding: '10px 18px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: 500,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Create Online Test
          </button>
        </div>
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          flex: 1,
          marginBottom: '20px',
        }}
      >
        {paginatedTests.map((test) => (
          <div
            key={test.id}
            style={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '10px',
              padding: '18px',
            }}
          >
            <h4
              style={{
                fontSize: '14px',
                marginBottom: '12px',
                color: '#374151',
                fontWeight: 500,
              }}
            >
              {test.title}
            </h4>

            <div
              style={{
                display: 'flex',
                gap: '20px',
                fontSize: '12px',
                color: '#6b7280',
                marginBottom: '12px',
              }}
            >
              <span>Candidates: {test.totalCandidates || 'Not Set'}</span>
              <span>Question Set: {test.questionSetCount || 'Not Set'}</span>
              <span>Exam Slots: {test.totalSlots || 'Not Set'}</span>
            </div>

            <button
              onClick={() => navigate(`/employer/test/${test.id}/candidates`)}
              style={{
                border: '1px solid #7c3aed',
                color: '#7c3aed',
                background: '#fff',
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '12px',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
              }}
            >
              View Candidates
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '20px',
          fontSize: '12px',
          color: '#6b7280',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Previous Button */}
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            style={{
              background: 'none',
              border: 'none',
              color: currentPage === 1 ? '#d1d5db' : '#6b7280',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            ‹
          </button>

          {/* Page Numbers */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                style={{
                  padding: '4px 8px',
                  background: pageNum === currentPage ? '#6366f1' : 'none',
                  color: pageNum === currentPage ? '#fff' : '#6b7280',
                  border: pageNum === currentPage ? 'none' : '1px solid #e5e7eb',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: pageNum === currentPage ? 600 : 500,
                  minWidth: '28px',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {pageNum}
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            style={{
              background: 'none',
              border: 'none',
              color: currentPage === totalPages ? '#d1d5db' : '#6b7280',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            ›
          </button>
        </div>

        <div>Online Test Per Page {TESTS_PER_PAGE}</div>
      </div>
    </div>
  );
};
