import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Tabbar, ConfigProvider } from 'react-vant';
import { Home as HomeIcon, Layout, User } from 'lucide-react';
import HomePage from './pages/Home';
import PracticePage from './pages/Practice';
import StudyPage from './pages/Study';
import StudyDetail from './pages/StudyDetail';
import ExamList from './pages/ExamList';
import ExamDetail from './pages/ExamDetail';
import QuestionPage from './pages/QuestionPage';
import ExamResult from './pages/ExamResult';
import ExamAnalysis from './pages/ExamAnalysis';
import './App.css';

const AppContent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const showTabbar = ['/', '/study', '/mine'].includes(location.pathname);

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/study" element={<StudyPage />} />
        <Route path="/study/:id" element={<StudyDetail />} />
        <Route path="/exams" element={<ExamList />} />
        <Route path="/exam/:id" element={<ExamDetail />} />
        <Route path="/question/:id" element={<QuestionPage />} />
        <Route path="/exam-result/:id" element={<ExamResult />} />
        <Route path="/analysis/:id" element={<ExamAnalysis />} />
      </Routes>

      {showTabbar && (
        <Tabbar value={location.pathname} onChange={(v) => navigate(v as string)} fixed placeholder>
          <Tabbar.Item name="/" icon={<HomeIcon size={20} />}>首页</Tabbar.Item>
          <Tabbar.Item name="/study" icon={<Layout size={20} />}>学习指南</Tabbar.Item>
          <Tabbar.Item name="/mine" icon={<User size={20} />}>我的</Tabbar.Item>
        </Tabbar>
      )}
    </div>
  );
};

function App() {
  return (
    <ConfigProvider themeVars={{ primaryColor: '#3b82f6' }}>
      <Router>
        <AppContent />
      </Router>
    </ConfigProvider>
  );
}

export default App;
