
import React, { useState, useCallback } from 'react';
import type { ProductionLog } from './types';
import { PlusIcon, AlertTriangleIcon, TableIcon } from './components/icons';

// --- Helper Components (defined outside the main App component) ---

interface ProductionFormProps {
  onAddLog: (newLog: Omit<ProductionLog, 'id' | 'date'>) => void;
}

const ProductionForm: React.FC<ProductionFormProps> = ({ onAddLog }) => {
  const [totalQuantity, setTotalQuantity] = useState('');
  const [defectiveQuantity, setDefectiveQuantity] = useState('');
  const [defectDetails, setDefectDetails] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = parseInt(totalQuantity, 10);
    const defective = parseInt(defectiveQuantity, 10);

    if (isNaN(total) || isNaN(defective) || total <= 0) {
      setError('생산량과 불량 생산량은 0보다 큰 숫자여야 합니다.');
      return;
    }
    if (defective < 0) {
      setError('불량 생산량은 0 이상이어야 합니다.');
      return;
    }
    if (defective > total) {
      setError('불량 생산량은 총 생산량을 초과할 수 없습니다.');
      return;
    }
    if (defectDetails.trim() === '') {
        setError('불량 종류를 입력해주세요.');
        return;
    }


    onAddLog({
      totalQuantity: total,
      defectiveQuantity: defective,
      defectDetails: defectDetails.trim(),
    });

    setTotalQuantity('');
    setDefectiveQuantity('');
    setDefectDetails('');
    setError(null);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">새 생산 기록 추가</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="totalQuantity" className="block text-sm font-medium text-gray-700 dark:text-gray-300">총 생산량</label>
            <input
              type="number"
              id="totalQuantity"
              value={totalQuantity}
              onChange={(e) => setTotalQuantity(e.target.value)}
              placeholder="예: 1000"
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="defectiveQuantity" className="block text-sm font-medium text-gray-700 dark:text-gray-300">불량 생산량</label>
            <input
              type="number"
              id="defectiveQuantity"
              value={defectiveQuantity}
              onChange={(e) => setDefectiveQuantity(e.target.value)}
              placeholder="예: 50"
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-white"
            />
          </div>
        </div>
        <div>
          <label htmlFor="defectDetails" className="block text-sm font-medium text-gray-700 dark:text-gray-300">불량 종류 (내용)</label>
          <textarea
            id="defectDetails"
            rows={3}
            value={defectDetails}
            onChange={(e) => setDefectDetails(e.target.value)}
            placeholder="예: 스크래치, 도색 불량"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900 dark:text-white"
          />
        </div>
        {error && (
          <div className="flex items-center p-3 text-sm text-red-700 bg-red-100 dark:bg-red-900 dark:text-red-300 rounded-lg" role="alert">
            <AlertTriangleIcon className="w-5 h-5 mr-2"/>
            <span className="font-medium">{error}</span>
          </div>
        )}
        <div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800 transition-colors"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            기록 추가
          </button>
        </div>
      </form>
    </div>
  );
};

interface ProductionTableProps {
    logs: ProductionLog[];
}

const ProductionTable: React.FC<ProductionTableProps> = ({ logs }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">생산 기록 현황</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">날짜</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">총 생산량</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">불량 생산량</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">불량률</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">불량 종류</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {logs.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400">
                                    생산 기록이 없습니다. 새 기록을 추가해주세요.
                                </td>
                            </tr>
                        ) : (
                            logs.map(log => {
                                const defectRate = log.totalQuantity > 0 ? (log.defectiveQuantity / log.totalQuantity) * 100 : 0;
                                const isHighDefectRate = defectRate > 5;
                                return (
                                    <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{log.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{log.totalQuantity.toLocaleString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{log.defectiveQuantity.toLocaleString()}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${isHighDefectRate ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>
                                            {defectRate.toFixed(2)}%
                                        </td>
                                        <td className="px-6 py-4 whitespace-normal text-sm text-gray-500 dark:text-gray-300 max-w-xs break-words">{log.defectDetails}</td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// --- Main App Component ---

const App: React.FC = () => {
  const [logs, setLogs] = useState<ProductionLog[]>([
    { id: '1', date: new Date(Date.now() - 86400000).toLocaleDateString(), totalQuantity: 1250, defectiveQuantity: 34, defectDetails: '케이스 스크래치' },
    { id: '2', date: new Date(Date.now() - 172800000).toLocaleDateString(), totalQuantity: 1100, defectiveQuantity: 88, defectDetails: 'PCB 납땜 불량, 전원 버튼 오작동' },
    { id: '3', date: new Date(Date.now() - 259200000).toLocaleDateString(), totalQuantity: 1500, defectiveQuantity: 21, defectDetails: '포장 박스 손상' },
  ]);

  const handleAddLog = useCallback((newLogData: Omit<ProductionLog, 'id' | 'date'>) => {
    const newLog: ProductionLog = {
      id: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      ...newLogData
    };
    setLogs(prevLogs => [newLog, ...prevLogs]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3">
                <TableIcon className="w-10 h-10 text-indigo-500"/>
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                생산 불량률 트래커
                </h1>
            </div>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            생산 데이터를 입력하고 불량률을 관리하세요.
          </p>
        </header>

        <main>
          <ProductionForm onAddLog={handleAddLog} />
          <ProductionTable logs={logs} />
        </main>

        <footer className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Production Defect Tracker. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
