import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getIssuesForProject } from '../services/api';

interface Issue {
  id: number;
  title: string;
  description: string;
  projectId: number;
  assigneeId: number;
  reporterId: number;
  stateId: number;
}

const IssueList: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [issues, setIssues] = useState<Issue[]>([]);

  useEffect(() => {
    const fetchIssues = async () => {
      if (!projectId) {
        navigate('/projects');
        return;
      }
      const data = await getIssuesForProject(projectId);
      setIssues(data);
    };
    fetchIssues();
  }, [projectId, navigate]);

  return (
    <div>
      {issues.map(issue => (
        <div key={issue.id}>
          <h3>{issue.title}</h3>
          <p>{issue.description}</p>
        </div>
      ))}
    </div>
  );
};

export default IssueList;