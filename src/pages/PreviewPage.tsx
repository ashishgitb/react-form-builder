import React, { useEffect, useState } from 'react';
import { Box, Button, MenuItem, TextField, Typography } from '@mui/material';
import { FormSchema } from '../types/formTypes';
import { runValidations } from '../utils/validators';
import { computeDerived } from '../utils/derived';

export default function PreviewPage({ schema }: { schema: FormSchema }) {
  const [values, setValues] = useState<Record<string, any>>(() => {
    const obj: Record<string, any> = {};
    for (const f of schema.fields) {
      obj[f.id] = f.defaultValue ?? (f.type === 'checkbox' ? false : '');
    }
    return obj;
  });
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    let changed = false;
    const newValues = { ...values };
    for (const f of schema.fields) {
      if (f.derived && f.derived.parents.length > 0) {
        const parents = f.derived.parents.map((p) => values[p]);
        const val = computeDerived(f.derived.expr, parents);
        if (newValues[f.id] !== val) {
          newValues[f.id] = val;
          changed = true;
        }
      }
    }
    if (changed) setValues(newValues);
  }, [values, schema.fields]);

  function onChange(id: string, v: any) {
    setValues((prev) => ({ ...prev, [id]: v }));
    const field = schema.fields.find((x) => x.id === id);
    if (field) {
      const errs = runValidations(v, field.validations);
      setErrors((prev) => ({ ...prev, [id]: errs }));
    }
  }

  function onSubmit() {
    const newErrors: Record<string, string[]> = {};
    for (const f of schema.fields) {
      newErrors[f.id] = runValidations(values[f.id], f.validations);
    }
    setErrors(newErrors);
    const anyErr = Object.values(newErrors).some((e) => e && e.length > 0);
    if (!anyErr) alert('Form valid — submission simulated');
  }

  return (
    <Box p={2}>
      <Typography variant="h6">Preview — {schema.name}</Typography>
      <Box sx={{ mt: 2 }}>
        {schema.fields.map((f) => (
          <Box key={f.id} sx={{ mb: 2 }}>
            {f.type === 'text' && (
              <TextField
                fullWidth
                label={f.label}
                value={values[f.id] ?? ''}
                onChange={(e) => onChange(f.id, e.target.value)}
              />
            )}
            {f.type === 'number' && (
              <TextField
                fullWidth
                type="number"
                label={f.label}
                value={values[f.id] ?? ''}
                onChange={(e) =>
                  onChange(
                    f.id,
                    e.target.value === '' ? '' : Number(e.target.value)
                  )
                }
              />
            )}
            {f.type === 'textarea' && (
              <TextField
                fullWidth
                multiline
                rows={4}
                label={f.label}
                value={values[f.id] ?? ''}
                onChange={(e) => onChange(f.id, e.target.value)}
              />
            )}
            {f.type === 'select' && (
              <TextField
                select
                fullWidth
                label={f.label}
                value={values[f.id] ?? ''}
                onChange={(e) => onChange(f.id, e.target.value)}
              >
                {f.options?.map((o) => (
                  <MenuItem key={o} value={o}>
                    {o}
                  </MenuItem>
                ))}
              </TextField>
            )}
            {f.type === 'checkbox' && (
              <Box>
                <label>
                  <input
                    type="checkbox"
                    checked={!!values[f.id]}
                    onChange={(e) => onChange(f.id, e.target.checked)}
                  />{' '}
                  {f.label}
                </label>
              </Box>
            )}
            <Box sx={{ color: 'red' }}>{errors[f.id]?.join(', ')}</Box>
            {f.derived && (
              <Box sx={{ mt: 1, fontStyle: 'italic', color: 'gray' }}>
                Derived: {String(values[f.id])}
              </Box>
            )}
          </Box>
        ))}
      </Box>
      <Button variant="contained" onClick={onSubmit}>
        Submit
      </Button>
    </Box>
  );
}
