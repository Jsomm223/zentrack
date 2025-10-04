import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getWorkflowsForProject } from '../services/api';

interface Workflow {
  id: number;
  name: string;
}

const WorkflowEditor: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [workflows, setWorkflows] = useState<Workflow[]>([]);

  useEffect(() => {
    const fetchWorkflows = async () => {
      if (!projectId) {
        navigate('/projects');
        return;
      }
      const data = await getWorkflowsForProject(projectId);
      setWorkflows(data);
    };
    fetchWorkflows();
  }, [projectId, navigate]);

  return (
    <div>
      {workflows.map(workflow => (
        <div key={workflow.id}>
          <h3>{workflow.name}</h3>
        </div>
      ))}
    </div>
  );
};

export default WorkflowEditor;