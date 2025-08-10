import { ValidationRule } from '../types/formTypes';

export function runValidations(value: any, rules: ValidationRule[] | undefined) {
  const errors: string[] = [];
  if (!rules) return errors;

  for (const r of rules) {
    if (r.type === 'required') {
      if (value === null || value === undefined || value === '') errors.push('Required');
    }
    if (r.type === 'minLength') {
      if (typeof value === 'string' && value.length < r.value)
        errors.push(`Minimum ${r.value} chars`);
    }
    if (r.type === 'maxLength') {
      if (typeof value === 'string' && value.length > r.value)
        errors.push(`Maximum ${r.value} chars`);
    }
    if (r.type === 'email') {
      if (typeof value === 'string' && (!value.includes('@') || !value.includes('.')))
        errors.push('Invalid email');
    }
    if (r.type === 'password') {
      if (typeof value === 'string') {
        if (value.length < 8) errors.push('Password must be 8+ chars');
        if (!/[0-9]/.test(value)) errors.push('Password must contain a number');
      }
    }
  }
  return errors;
}
