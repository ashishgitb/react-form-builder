import React, { useEffect, useState } from 'react';
import { Box, List, ListItem, ListItemText, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { FormSchema } from '../types/formTypes';
import { loadForms } from '../utils/localStorageHelpers';

export default function MyFormsPage() {
  const navigate = useNavigate();
  const [forms, setForms] = useState<FormSchema[]>(() => loadForms());

  useEffect(() => {
    setForms(loadForms());
  }, []);

  function openForm(id: string) {
    navigate(`/preview/${id}`);
  }

  return (
    <Box p={2}>
      <Typography variant="h6">My Forms</Typography>
      <List>
        {forms.map((f) => (
          <ListItem key={f.id} button onClick={() => openForm(f.id)}>
            <ListItemText
              primary={f.name}
              secondary={new Date(f.createdAt).toLocaleString()}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
