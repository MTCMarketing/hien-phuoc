import React, { useState } from "react";
import "./form.css";
import FormRenderer from '../../components/FormBuilder/FormRenderer';
import "../../components/FormBuilder/FormRenderer.css";

import { useResolvedFormData } from "../../hooks/useResolvedFormData";
import { useCMS } from "../../contexts/CMSContext";

const TESTING_DISABLE_SUBMIT: boolean = false;

const FORM_KEY = {
  default: "chuong-trinh-thien",
  local: 'ghiDanhThienContent'
};

const GhiDanhThienForm: React.FC = () => {

  const { displayData } = useCMS();
  const content = (displayData.pages.page3 as any)[FORM_KEY.local];

  const { form }: any = useResolvedFormData(FORM_KEY);

  const resolvedForm = content?.form ?? form;
  const resolvedTitle = content?.title ?? form?.title ?? "";
  const resolvedDesktopImage = content?.desktopImage ?? form?.desktopImage ?? "";
  const resolvedSubmitLabel = content?.submitLabel ?? "Submit";

  const [dateError, setDateError] = useState("");
  const [loading, setLoading] = useState(false);

  // ─────────────────────────────────────────────
  // GUARD
  // ─────────────────────────────────────────────
  if (!resolvedForm) {
    return null;
  }

  // ─────────────────────────────────────────────
  // FAKE SUBMIT (replace later if needed)
  // ─────────────────────────────────────────────
  const emulateSubmit = async (data: any) => {
    console.log("SUBMIT DATA:", data);
    return new Promise((resolve) => setTimeout(resolve, 1000));
  };

  // ─────────────────────────────────────────────
  // SUBMIT (NO ENCRYPTION)
  // ─────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (dateError || loading) return;

    setLoading(true);

    try {
      const formEl = e.currentTarget;
      const formDataObj = new FormData(formEl);

      const submissionValues: Record<string, any> = {};
      formDataObj.forEach((value, key) => {
        submissionValues[key] = value;
      });

      const mappings: Record<string, string> = {};

      resolvedForm.fields.forEach((field: any, index: number) => {
        const fieldId = `field_${index}`;
        if (field.mapping) {
          mappings[fieldId] = field.mapping;
        }
      });

      mappings["form"] = resolvedForm.id;

      const finalPayload = {
        ...submissionValues,
        mappings,
      };

      console.log("FINAL PAYLOAD:", finalPayload);

      if (TESTING_DISABLE_SUBMIT) return;

      await emulateSubmit(finalPayload);

      alert("Cảm ơn! Thông tin của bạn đã được gửi thành công.");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────────
  // UI
  // ─────────────────────────────────────────────
  const renderSubmitButton = () => (
    <div className="from-form-submit">
      <button
        type="submit"
        disabled={loading || !!dateError}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          minWidth: '140px'
        }}
      >
        {loading
          ? <><span className="spinner"></span> Sending...</>
          : resolvedSubmitLabel}
      </button>
    </div>
  );

  return (
    <section id="GHI-DANH-THIỀN">
      <style>{`
        .spinner { width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.3); border-radius: 50%; border-top-color: #fff; animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        button:disabled { opacity: 0.7; cursor: not-allowed; }
        input.error { border-color: red; }
      `}</style>

      {/* DESKTOP */}
      <section className="from-register-section from-register-desktop">
        <div className="from-register-container">
          <div className="from-register-image">
            <img src={resolvedDesktopImage} alt="Decoration" />
          </div>

          <div className="from-register-form">
            <h2 className="from-register-title">{resolvedTitle}</h2>
            <div className="from-register-underline" />

            <form onSubmit={handleSubmit}>
              <div className="custom-form-container">
                <FormRenderer form={resolvedForm} />
              </div>

              {renderSubmitButton()}
            </form>
          </div>
        </div>
      </section>

      {/* MOBILE */}
      <div className="from-register-mobile">
        <div className="from-register-mobile-header">
          <h2 className="from-register-title">{resolvedTitle}</h2>
          <div className="from-register-underline" />
        </div>

        <div className="from-register-mobile-content">
          <form onSubmit={handleSubmit}>
            <div className="custom-form-container">
              <FormRenderer form={resolvedForm} />
            </div>

            {renderSubmitButton()}
          </form>
        </div>
      </div>
    </section>
  );
};

export default GhiDanhThienForm;