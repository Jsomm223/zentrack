import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import IssueList from './components/IssueList';
import IssueDetail from './components/IssueDetail';
import WorkflowEditor from './components/WorkflowEditor';
import useTheme from './hooks/useTheme';

const App: React.FC = () => {
  const { mode } = useTheme();

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/projects" element={<ProjectList />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/projects/:projectId/issues" element={<IssueList />} />
        <Route path="/issues/:id" element={<IssueDetail />} />
        <Route path="/projects/:projectId/workflows" element={<WorkflowEditor />} />
      </Routes>
    </Router>
  );
};

export default App;