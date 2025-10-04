import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getIssue } from '../services/api';

interface Issue {
  id: number;
  title: string;
  description: string;
  projectId: number;
  assigneeId: number;
  reporterId: number;
  stateId: number;
}

const IssueDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [issue, setIssue] = useState<Issue | null>(null);

  useEffect(() => {
    if (!id) {
      navigate('/projects');
      return;
    }

    getIssue(id).then(response => { // Pass id as string
      setIssue(response);
    }).catch(error => {
      console.error('Error fetching issue:', error);
      navigate('/projects');
    });
  }, [id, navigate]);

  if (!issue) return <div>Loading...</div>;

  return (
    <div>
      <h2>{String(issue.title)}</h2>
      <p>{String(issue.description)}</p>
      <p>Issue ID: {String(issue.id)}</p>
    </div>
  );
};

export default IssueDetail;