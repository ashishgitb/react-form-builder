import React, { useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material';
import { FieldSchema, FieldType, FormSchema } from '../types/formTypes';
import { uid, saveFormSchema } from '../utils/localStorageHelpers';
import FieldList from '../components/FieldList';
import FieldEditor from '../components/FieldEditor';

export default function CreatePage() {
  const [fields, setFields] = useState<FieldSchema[]>([]);
  const [editing, setEditing] = useState<FieldSchema | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [formName, setFormName] = useState('');

  function addField(type: FieldType) {
    const f: FieldSchema = {
      id: uid('f'),
      type,
      label: `${type} field`,
      required: false,
      defaultValue: type === 'checkbox' ? false : '',
      options: (type === 'select' || type === 'radio') ? ['Option 1', 'Option 2'] : [],
      validations: [],
      derived: null
    };
    setFields((s) => [...s, f]);
    setEditing(f);
    setEditorOpen(true);
  }

  function saveField(updated: FieldSchema) {
    setFields((s) => s.map((x) => (x.id === updated.id ? updated : x)));
    setEditorOpen(false);
  }

  function deleteField(id: string) {
    setFields((s) => s.filter((f) => f.id !== id));
  }

  function moveUp(index: number) {
    if (index <= 0) return;
    setFields((s) => {
      const a = [...s];
      [a[index - 1], a[index]] = [a[index], a[index - 1]];
      return a;
    });
  }

  function moveDown(index: number) {
    if (index >= fields.length - 1) return;
    setFields((s) => {
      const a = [...s];
      [a[index + 1], a[index]] = [a[index], a[index + 1]];
      return a;
    });
  }

  function onSaveForm() {
    if (!formName.trim()) {
      alert('Please enter a form name');
      return;
    }
    const schema: FormSchema = {
      id: uid('form'),
      name: formName.trim(),
      createdAt: new Date().toISOString(),
      fields
    };
    saveFormSchema(schema);
    setSaveOpen(false);
    alert('Form saved to localStorage');
  }

  return (
    <Box p={2}>
      <Typography variant="h6">Form Builder</Typography>

      <Box sx={{ display: 'flex', gap: 1, mt: 1, mb: 2, flexWrap: 'wrap' }}>
        <Button onClick={() => addField('text')}>Add Text</Button>
        <Button onClick={() => addField('number')}>Add Number</Button>
        <Button onClick={() => addField('textarea')}>Add Textarea</Button>
        <Button onClick={() => addField('select')}>Add Select</Button>
        <Button onClick={() => addField('radio')}>Add Radio</Button>
        <Button onClick={() => addField('checkbox')}>Add Checkbox</Button>
        <Button onClick={() => addField('date')}>Add Date</Button>
      </Box>

      <FieldList
        fields={fields}
        onEdit={(f) => {
          setEditing(f);
          setEditorOpen(true);
        }}
        onDelete={deleteField}
        onMoveUp={moveUp}
        onMoveDown={moveDown}
      />

      <Box sx={{ mt: 2 }}>
        <Button variant="contained" onClick={() => setSaveOpen(true)}>
          Save Form
        </Button>
      </Box>

      {/* Save form dialog */}
      <Dialog open={saveOpen} onClose={() => setSaveOpen(false)}>
        <DialogTitle>Save Form</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Form name"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSaveOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onSaveForm}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Field editor modal */}
      <FieldEditor
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        field={editing}
        allFields={fields}
        onSave={saveField}
      />
    </Box>
  );
}
