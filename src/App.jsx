import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import RainfallEntry from './pages/RainfallEntry';
import HistoryReports from './pages/HistoryReports';
import InsightsTips from './pages/InsightsTips';
import UserSetup from './pages/UserSetup';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/setup" element={<UserSetup />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add" element={<RainfallEntry />} />
          <Route path="history" element={<HistoryReports />} />
          <Route path="tips" element={<InsightsTips />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
