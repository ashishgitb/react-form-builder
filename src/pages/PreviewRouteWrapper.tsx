import React from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import { FormSchema } from '../types/formTypes';
import PreviewPage from './PreviewPage';

export default function PreviewRouteWrapper({ forms }: { forms: FormSchema[] }) {
  const { id } = useParams();
  const form = forms.find((f) => f.id === id);
  if (!form) return <Box p={2}>Form not found</Box>;
  return <PreviewPage schema={form} />;
}
