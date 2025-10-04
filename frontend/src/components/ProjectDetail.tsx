import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Typography } from '@mui/material';
import { getProject } from '../services/api';

interface Project {
  id: number;
  name: string;
  description: string;
}

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) {
        navigate('/projects');
        return;
      }
      const data = await getProject(id);
      setProject(data);
    };
    fetchProject();
  }, [id, navigate]);

  if (!project) return <div>Loading...</div>;

  return (
    <div>
      <Typography variant="h4">{project.name}</Typography>
      <Typography>{project.description}</Typography>
      <Link to={`/projects/${id}/issues`}>Issues</Link>
      <Link to={`/projects/${id}/workflows`}>Workflows</Link>
    </div>
  );
};

export default ProjectDetail;