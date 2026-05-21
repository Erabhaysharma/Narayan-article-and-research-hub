import React from "react";
import { FiEdit3, FiAlignLeft, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const DetailsForm = ({ data = {}, setData, onNext, onBack }) => {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isValid = data?.title?.trim() && data?.description?.trim();

  const handleNext = () => {
    if (!isValid) return;
    onNext();
  };

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Content Information</h2>
      <p style={subHeaderStyle}>Please provide a title and brief summary.</p>

      {/* Title */}
      <div style={fieldContainer}>
        <label style={labelStyle}>
          <FiEdit3 style={iconInline} />
          Short Title <span style={{ color: "#ef4444" }}>*</span>
        </label>

        <input
          type="text"
          name="title"
          placeholder="Enter a catchy title..."
          value={data?.title || ""}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      {/* Description */}
      <div style={fieldContainer}>
        <label style={labelStyle}>
          <FiAlignLeft style={iconInline} />
          Short Description <span style={{ color: "#ef4444" }}>*</span>
        </label>

        <textarea
          name="description"
          rows="5"
          placeholder="Provide a brief overview of your post..."
          value={data?.description || ""}
          onChange={handleChange}
          style={{ ...inputStyle, resize: "none" }}
        />
      </div>

      {/* Footer Buttons */}
      <div style={footerStyle}>
        <button
          type="button"
          onClick={onBack}
          style={backButtonStyle}
        >
          <FiChevronLeft size={20} />
          Back
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!isValid}
          style={{
            ...nextButtonStyle,
            opacity: isValid ? 1 : 0.6,
            cursor: isValid ? "pointer" : "not-allowed",
          }}
        >
          Next
          <FiChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

/* ---------------- Styles ---------------- */

const containerStyle = {
  maxWidth: "700px",
  width: "90%",
  margin: "20px auto",
  padding: "30px",
  borderRadius: "16px",
  backgroundColor: "#ffffff",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const headerStyle = {
  color: "#1e3a8a",
  fontSize: "24px",
  fontWeight: "700",
  marginBottom: "8px",
};

const subHeaderStyle = {
  color: "#64748b",
  fontSize: "14px",
  marginBottom: "24px",
};

const fieldContainer = {
  marginBottom: "20px",
};

const labelStyle = {
  display: "flex",
  alignItems: "center",
  fontWeight: "600",
  marginBottom: "10px",
  color: "#1e40af",
  fontSize: "14px",
};

const iconInline = {
  marginRight: "8px",
};

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: "10px",
  border: "2px solid #dbeafe",
  backgroundColor: "#f8fafc",
  color: "#1e3a8a",
  fontSize: "15px",
  boxSizing: "border-box",
  outline: "none",
};

const footerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "32px",
  paddingTop: "20px",
  borderTop: "1px solid #f1f5f9",
};

const backButtonStyle = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: "12px 24px",
  backgroundColor: "#f1f5f9",
  color: "#475569",
  border: "none",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
};

const nextButtonStyle = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: "12px 32px",
  backgroundColor: "#2563eb",
  color: "#ffffff",
  border: "none",
  borderRadius: "8px",
  fontWeight: "600",
};

export default DetailsForm;