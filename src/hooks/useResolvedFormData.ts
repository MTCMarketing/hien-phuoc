import { useState, useEffect } from 'react';
import { Form } from '../components/ppm/cms/form-builder/FormBuilderTypes';
import { useResolved } from '../contexts/ResolvedContentContext';

type FormKeyType = {
  default: string;
  local: string;
};

export const useResolvedFormData = (
  formKey: FormKeyType,
  pageResoltionData?: any,
  test?: { version?: number; clear?: boolean }
) => {
  const [form, setForm] = useState<Form | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ ONLY SOURCE: hardcoded content (via useResolved)
  const resolved = useResolved();

  const formLocalRaw =
    pageResoltionData ??
    resolved?.pages?.page3?.[formKey.local];

  const formLocal: any = formLocalRaw?.form ?? null;

  useEffect(() => {
    setLoading(true);

    // no competition, no logic
    setForm(formLocal);

    setLoading(false);
  }, [formLocal]);

  return {
    form,
    loading,
    logs: [], // keep API shape
    nonLocalStorageVersion: 0 // keep API shape
  };
};