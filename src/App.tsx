import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AppBar, Toolbar, Button, Container } from '@mui/material';
import CreatePage from './pages/CreatePage';
import MyFormsPage from './pages/MyFormsPage';
import PreviewRouteWrapper from './pages/PreviewRouteWrapper';
import { FormSchema } from './types/formTypes';
import { loadForms } from './utils/localStorageHelpers';

export default function App() {
  const [forms, setForms] = useState<FormSchema[]>(() => loadForms());

  useEffect(() => {
    function onStorage() { setForms(loadForms()); }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/create">Create</Button>
          <Button color="inherit" component={Link} to="/myforms">My Forms</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 2 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/create" replace />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/myforms" element={<MyFormsPage />} />
          <Route path="/preview/:id" element={<PreviewRouteWrapper forms={forms} />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
