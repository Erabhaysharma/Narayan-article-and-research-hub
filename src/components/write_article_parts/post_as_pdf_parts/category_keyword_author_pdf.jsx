import React from 'react';
import { FiGrid, FiHash, FiUser, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const MetadataForm = ({ data = {}, setData, onNext, onBack }) => {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Safe validation
  const isStepValid =
    data?.category?.trim() &&
    data?.keywords?.trim() &&
    data?.author?.trim();

  const handleNext = () => {
    if (!isStepValid) return;
    onNext();
  };

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Step 3: Metadata</h2>
      <p style={subHeaderStyle}>Categorize your content to make it easier to find.</p>

      {/* Category */}
      <div style={fieldContainer}>
        <label style={labelStyle}>
          <FiGrid style={iconInline} /> Category <span style={{ color: '#ef4444' }}>*</span>
        </label>

        <select
          name="category"
          value={data?.category || ""}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="" disabled>Select a category</option>
          <option value="Technology">Technology</option>
          <option value="Education">Education</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Business">Business</option>
        </select>
      </div>

      {/* Keywords */}
      <div style={fieldContainer}>
        <label style={labelStyle}>
          <FiHash style={iconInline} /> Keywords <span style={{ color: '#ef4444' }}>*</span>
        </label>

        <input
          type="text"
          name="keywords"
          placeholder="e.g. React, PDF, Tutorial (comma separated)"
          value={data?.keywords || ""}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      {/* Author */}
      <div style={fieldContainer}>
        <label style={labelStyle}>
          <FiUser style={iconInline} /> Author Name <span style={{ color: '#ef4444' }}>*</span>
        </label>

        <input
          type="text"
          name="author"
          placeholder="Enter your full name"
          value={data?.author || ""}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      {/* Navigation */}
      <div style={footerStyle}>
        <button
          type="button"
          onClick={onBack}
          style={backButtonStyle}
        >
          <FiChevronLeft size={20} /> Back
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!isStepValid}
          style={{
            ...nextButtonStyle,
            opacity: isStepValid ? 1 : 0.6,
            cursor: isStepValid ? "pointer" : "not-allowed"
          }}
        >
          Next <FiChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

// --- Styles (UNCHANGED) ---
const containerStyle = {
  maxWidth: '700px',
  width: '90%',
  margin: '20px auto',
  padding: '30px',
  borderRadius: '16px',
  backgroundColor: '#ffffff',
  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const headerStyle = { color: '#1e3a8a', fontSize: '24px', fontWeight: '700', marginBottom: '8px' };
const subHeaderStyle = { color: '#64748b', fontSize: '14px', marginBottom: '24px' };
const fieldContainer = { marginBottom: '20px' };
const labelStyle = { display: 'flex', alignItems: 'center', fontWeight: '600', marginBottom: '10px', color: '#1e40af', fontSize: '14px' };
const iconInline = { marginRight: '8px' };

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: '10px',
  border: '2px solid #dbeafe',
  backgroundColor: '#f8fafc',
  color: '#1e3a8a',
  fontSize: '15px',
  boxSizing: 'border-box',
  outline: 'none',
  transition: 'border-color 0.2s ease',
};

const footerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '32px',
  paddingTop: '20px',
  borderTop: '1px solid #f1f5f9',
};

const backButtonStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '12px 24px',
  backgroundColor: '#f1f5f9',
  color: '#475569',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '600',
  cursor: 'pointer',
};

const nextButtonStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '12px 32px',
  backgroundColor: '#2563eb',
  color: '#ffffff',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '600',
};

export default MetadataForm;