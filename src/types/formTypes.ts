export type FieldType =
  | 'text'
  | 'number'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date';

export type ValidationRule =
  | { type: 'required' }
  | { type: 'minLength'; value: number }
  | { type: 'maxLength'; value: number }
  | { type: 'email' }
  | { type: 'password' };

export interface FieldSchema {
  id: string;
  type: FieldType;
  label: string;
  required?: boolean;
  defaultValue?: any;
  options?: string[];
  validations?: ValidationRule[];
  derived?: { parents: string[]; expr: string } | null;
}

export interface FormSchema {
  id: string;
  name: string;
  createdAt: string;
  fields: FieldSchema[];
}
