import { FormSchema } from '../types/formTypes';

const LS_KEY = 'form_builder_forms_v1';

export function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function loadForms(): FormSchema[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as FormSchema[]) : [];
  } catch {
    return [];
  }
}

export function saveFormSchema(schema: FormSchema) {
  const forms = loadForms();
  const idx = forms.findIndex((f) => f.id === schema.id);
  if (idx >= 0) forms[idx] = schema;
  else forms.push(schema);
  localStorage.setItem(LS_KEY, JSON.stringify(forms));
}
