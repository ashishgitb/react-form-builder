import React from 'react';
import { FieldSchema } from '../types/formTypes';
import { Box, Button, IconButton, List, ListItem, ListItemText } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

export default function FieldList({
  fields,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown
}: {
  fields: FieldSchema[];
  onEdit: (f: FieldSchema) => void;
  onDelete: (id: string) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
}) {
  return (
    <List>
      {fields.map((f, i) => (
        <ListItem
          key={f.id}
          secondaryAction={
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton onClick={() => onMoveUp(i)} size="small">
                <ArrowUpwardIcon fontSize="small" />
              </IconButton>
              <IconButton onClick={() => onMoveDown(i)} size="small">
                <ArrowDownwardIcon fontSize="small" />
              </IconButton>
              <Button onClick={() => onEdit(f)}>Edit</Button>
              <IconButton onClick={() => onDelete(f.id)} aria-label="delete">
                <DeleteIcon />
              </IconButton>
            </Box>
          }
        >
          <ListItemText
            primary={`${f.label} (${f.type})`}
            secondary={f.derived ? 'Derived' : f.validations?.length ? 'Validated' : ''}
          />
        </ListItem>
      ))}
    </List>
  );
}
