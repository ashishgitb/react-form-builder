import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Switch,
  TextField,
  Typography
} from '@mui/material';
import { FieldSchema, ValidationRule } from '../types/formTypes';

export default function FieldEditor({
  open,
  onClose,
  field,
  allFields,
  onSave
}: {
  open: boolean;
  onClose: () => void;
  field: FieldSchema | null;
  allFields: FieldSchema[];
  onSave: (f: FieldSchema) => void;
}) {
  const [draft, setDraft] = useState<FieldSchema | null>(field);

  useEffect(() => {
    setDraft(field);
  }, [field]);

  if (!draft) return null;

  function set<K extends keyof FieldSchema>(key: K, value: FieldSchema[K]) {
    setDraft((d) => (d ? { ...d, [key]: value } : d));
  }

  // Toggle simple on/off validations
  function toggleValidation(type: ValidationRule['type']) {
    if (!draft) return;
    const current = draft.validations || [];
    if (current.some((c) => c.type === type)) {
      set('validations', current.filter((c) => c.type !== type) as any);
    } else {
      const newRule =
        type === 'minLength' || type === 'maxLength'
          ? { type: type as any, value: 0 }
          : { type } as any;
      set('validations', [...current, newRule]);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Edit Field</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'grid', gap: 2, mt: 1 }}>
          <TextField
            label="Label"
            value={draft.label}
            onChange={(e) => set('label', e.target.value)}
          />
          <Typography variant="body2">Type: {draft.type}</Typography>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography>Required</Typography>
            <Switch
              checked={!!draft.required}
              onChange={(e) => set('required', e.target.checked)}
            />
          </Box>

          <TextField
            label="Default value"
            value={String(draft.defaultValue ?? '')}
            onChange={(e) =>
              set(
                'defaultValue',
                draft.type === 'checkbox' ? e.target.value === 'true' : e.target.value
              )
            }
          />

          {(draft.type === 'select' || draft.type === 'radio') && (
            <TextField
              label="Options (comma separated)"
              value={(draft.options || []).join(',')}
              onChange={(e) =>
                set('options', e.target.value.split(',').map((s) => s.trim()))
              }
            />
          )}

          {/* Validation buttons */}
          <Box>
            <Typography variant="subtitle2">Validations</Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
              <Button
                variant={
                  draft.validations?.some((v) => v.type === 'required')
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => toggleValidation('required')}
              >
                Required
              </Button>
              <Button
                variant={
                  draft.validations?.some((v) => v.type === 'email')
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => toggleValidation('email')}
              >
                Email
              </Button>
              <Button
                variant={
                  draft.validations?.some((v) => v.type === 'password')
                    ? 'contained'
                    : 'outlined'
                }
                onClick={() => toggleValidation('password')}
              >
                Password
              </Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              <TextField
                label="Min length"
                type="number"
                value={
                  (draft.validations?.find((v) => v.type === 'minLength') as any)?.value ??
                  ''
                }
                onChange={(e) => {
                  const v = Number(e.target.value || 0);
                  const cur = draft.validations || [];
                  const others = cur.filter((x) => x.type !== 'minLength');
                  if (e.target.value === '') set('validations', others);
                  else set('validations', [...others, { type: 'minLength', value: v } as any]);
                }}
              />
              <TextField
                label="Max length"
                type="number"
                value={
                  (draft.validations?.find((v) => v.type === 'maxLength') as any)?.value ??
                  ''
                }
                onChange={(e) => {
                  const v = Number(e.target.value || 0);
                  const cur = draft.validations || [];
                  const others = cur.filter((x) => x.type !== 'maxLength');
                  if (e.target.value === '') set('validations', others);
                  else set('validations', [...others, { type: 'maxLength', value: v } as any]);
                }}
              />
            </Box>
          </Box>

          {/* Derived field configuration */}
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2">Derived field</Typography>
            <Typography variant="caption">
              Mark this field as derived from other fields.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
              {allFields
                .filter((af) => af.id !== draft.id)
                .map((af) => (
                  <Button
                    key={af.id}
                    variant={
                      draft.derived?.parents.includes(af.id) ? 'contained' : 'outlined'
                    }
                    onClick={() => {
                      const parents = draft.derived?.parents ?? [];
                      if (parents.includes(af.id)) {
                        set('derived', {
                          ...(draft.derived || { parents: [], expr: '' }),
                          parents: parents.filter((p) => p !== af.id)
                        });
                      } else {
                        set('derived', {
                          ...(draft.derived || { parents: [], expr: '' }),
                          parents: [...parents, af.id]
                        });
                      }
                    }}
                  >
                    {af.label}
                  </Button>
                ))}
            </Box>

            <TextField
              label="Expression (e.g. (p0)=>p0*2 or p0 + p1)"
              value={draft.derived?.expr ?? ''}
              onChange={(e) =>
                set('derived', {
                  ...(draft.derived || { parents: [], expr: '' }),
                  expr: e.target.value
                })
              }
              fullWidth
              sx={{ mt: 1 }}
            />

            <Button sx={{ mt: 1 }} onClick={() => set('derived', null)}>
              Clear derived
            </Button>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={() => {
            if (draft) onSave(draft);
          }}
          variant="contained"
        >
          Save Field
        </Button>
      </DialogActions>
    </Dialog>
  );
}
