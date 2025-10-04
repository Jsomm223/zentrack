import React, { useEffect, useState } from 'react';
import { getProjects } from '../services/api';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { Link } from 'react-router-dom';

const ProjectList: React.FC = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const data = await getProjects();
      setProjects(data);
    };
    fetchProjects();
  }, []);

  return (
    <List>
      {projects.map((project: any) => (
        <ListItem key={project.id} component={Link} to={`/projects/${project.id}`}>
          <ListItemText primary={project.name} />
        </ListItem>
      ))}
    </List>
  );
};

export default ProjectList;