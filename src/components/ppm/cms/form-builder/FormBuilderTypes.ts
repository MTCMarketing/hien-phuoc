// @ppm-template:role-based-auth

// ---------- CORE FORM TYPES ----------

export type Form = {
  id: string;
  title: string;
  source ?: string;
  description?: string;
  settings?: any;
  fields: FormField[];
  locked?: boolean;
  meta?: any
};

// ---------- FIELD TYPES ----------

export type BaseField = {
  id: string;
  name: string;
  required?: boolean;
  helpText?: string | null;
  placeholder?: string;
  defaultValue?: any;
  validation?: FieldValidation | null;
};

export type FormField =
  | ShortAnswerField
  | EmailField
  | PhoneNumberField
  | ParagraphField
  | MultipleChoiceField
  | DropdownField
  | CheckboxesField
  | LinearScaleField
  | MultipleChoiceGridField
  | CheckboxGridField
  | DateField
  | TimeField
  | FileUploadField;

// ---------- VALIDATION (shared) ----------

export type FieldValidation = {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  errorMessage?: string;
  mode?: "text" | "email" | "number" | "url";
  maxFiles?: number;
  maxSizeMB?: number;
};

// ---------- INDIVIDUAL FIELD SHAPES ----------

export type ShortAnswerField = BaseField & {
  type: "short_answer";
};

export type EmailField = BaseField & {
  type: "email_address";
};

export type PhoneNumberField = BaseField & {
  type: "phone_number";
};

export type ParagraphField = BaseField & {
  type: "paragraph";
};

export type MultipleChoiceField = BaseField & {
  type: "multiple_choice";
  options: string[];
};

export type DropdownField = BaseField & {
  type: "dropdown";
  options: string[];
};

export type CheckboxesField = BaseField & {
  type: "checkboxes";
  options: string[];
};

export type LinearScaleField = BaseField & {
  type: "linear_scale";
  scale: {
    min: number;
    max: number;
    minLabel?: string;
    maxLabel?: string;
  };
};

export type MultipleChoiceGridField = BaseField & {
  type: "multiple_choice_grid";
  rows: string[];
  columns: string[];
};

export type CheckboxGridField = BaseField & {
  type: "checkbox_grid";
  rows: string[];
  columns: string[];
};

export type DateField = BaseField & {
  type: "date";
};

export type TimeField = BaseField & {
  type: "time";
};

export type FileUploadField = BaseField & {
  type: "file_upload";
  validation?: {
    maxFiles?: number;
    maxSizeMB?: number;
  } | null;
};