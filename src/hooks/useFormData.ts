import { useState } from 'react';
import { Form, FormField } from '../components/ppm/cms/form-builder/FormBuilderTypes';

export const useFormData = (isAuth?: boolean) => {
    const [forms, setForms] = useState<Form[]>([]);
    const [loading, setLoading] = useState(false);

    const createForm = (title: string, fields: FormField[] = []): Form => {
        const newForm: Form = {
            id: `form_${Date.now()}`,
            title: title || 'Untitled Form',
            fields
        };

        setForms(prev => [...prev, newForm]);
        return newForm;
    };

    const updateForm = (formId: string, updates: Partial<Form>) => {
        setForms(prev =>
            prev.map(f => (f.id === formId ? { ...f, ...updates } : f))
        );
    };

    const deleteForm = (formId: string) => {
        setForms(prev => prev.filter(f => f.id !== formId));
    };

    const renameForm = (formId: string, newTitle: string) => {
        updateForm(formId, { title: newTitle });
    };

    const addField = (formId: string, field: FormField) => {
        setForms(prev =>
            prev.map(f =>
                f.id === formId
                    ? { ...f, fields: [...f.fields, field] }
                    : f
            )
        );
    };

    const removeField = (formId: string, fieldId: string) => {
        setForms(prev =>
            prev.map(f =>
                f.id === formId
                    ? { ...f, fields: f.fields.filter(field => field.id !== fieldId) }
                    : f
            )
        );
    };

    return {
        forms,
        loading,
        createForm,
        updateForm,
        deleteForm,
        renameForm,
        addField,
        removeField
    };
};