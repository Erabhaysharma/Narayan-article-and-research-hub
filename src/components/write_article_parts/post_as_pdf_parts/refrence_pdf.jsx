import React from 'react';
import { 
  FiPlus, FiTrash2, FiBook, FiUser, FiCalendar, 
  FiLink, FiChevronLeft, FiSave, FiCheckCircle 
} from "react-icons/fi";

const ReferencesForm = ({ data = {}, setData, onBack, onSaveDraft, onPublish }) => {

  const references = data?.references || [];

  const addReference = () => {
    const newRef = { title: '', author: '', year: '', url: '' };

    setData((prev) => ({
      ...prev,
      references: [...(prev.references || []), newRef]
    }));
  };

  const removeReference = (index) => {
    setData((prev) => ({
      ...prev,
      references: (prev.references || []).filter((_, i) => i !== index)
    }));
  };

  const handleRefChange = (index, e) => {
    const { name, value } = e.target;

    setData((prev) => {
      const updatedRefs = [...(prev.references || [])];
      updatedRefs[index] = {
        ...updatedRefs[index],
        [name]: value
      };

      return {
        ...prev,
        references: updatedRefs
      };
    });
  };

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Step 4: References</h2>
      <p style={subHeaderStyle}>Add citations or external links (Optional).</p>

      {references.map((ref, index) => (
        <div key={index} style={refCard}>
          <div style={refHeader}>
            <span style={refCount}>Reference #{index + 1}</span>

            <button
              type="button"
              onClick={() => removeReference(index)}
              style={deleteBtn}
            >
              <FiTrash2 />
            </button>
          </div>

          <div style={gridContainer}>
            <div style={inputGroup}>
              <label style={labelStyle}><FiBook size={14}/> Title</label>
              <input
                name="title"
                value={ref?.title || ""}
                onChange={(e) => handleRefChange(index, e)}
                placeholder="Article title"
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={labelStyle}><FiUser size={14}/> Author</label>
              <input
                name="author"
                value={ref?.author || ""}
                onChange={(e) => handleRefChange(index, e)}
                placeholder="Author name"
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={labelStyle}><FiCalendar size={14}/> Year</label>
              <input
                name="year"
                value={ref?.year || ""}
                onChange={(e) => handleRefChange(index, e)}
                placeholder="YYYY"
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={labelStyle}><FiLink size={14}/> URL</label>
              <input
                name="url"
                value={ref?.url || ""}
                onChange={(e) => handleRefChange(index, e)}
                placeholder="https://..."
                style={inputStyle}
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addReference}
        style={addBtn}
      >
        <FiPlus /> Add Reference
      </button>

      {/* Navigation */}
      <div style={footerStyle}>
        <button
          type="button"
          onClick={onBack}
          style={backButtonStyle}
        >
          <FiChevronLeft /> Back
        </button>

        <div style={rightGroup}>
          <button
            type="button"
            onClick={onSaveDraft}
            style={draftButtonStyle}
          >
            <FiSave /> Save as Draft
          </button>

          <button
            type="button"
            onClick={onPublish}
            style={publishButtonStyle}
          >
            <FiCheckCircle /> Check & Publish
          </button>
        </div>
      </div>
    </div>
  );
};


// --- Styles (UNCHANGED) ---
const containerStyle = { maxWidth: '800px', width: '90%', margin: '20px auto', padding: '30px', borderRadius: '16px', backgroundColor: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', fontFamily: 'sans-serif' };
const headerStyle = { color: '#1e3a8a', marginBottom: '8px' };
const subHeaderStyle = { color: '#64748b', fontSize: '14px', marginBottom: '24px' };

const refCard = { backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '15px' };
const refHeader = { display: 'flex', justifyContent: 'space-between', marginBottom: '15px' };
const refCount = { fontWeight: 'bold', color: '#1e40af' };
const deleteBtn = { background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '18px' };

const gridContainer = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '5px' };
const labelStyle = { fontSize: '12px', fontWeight: '600', color: '#475569', display: 'flex', alignItems: 'center', gap: '5px' };
const inputStyle = { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px' };

const addBtn = { width: '100%', padding: '12px', borderRadius: '8px', border: '2px dashed #bfdbfe', backgroundColor: '#eff6ff', color: '#2563eb', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '30px' };

const footerStyle = { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #f1f5f9' };
const rightGroup = { display: 'flex', gap: '10px', flexWrap: 'wrap' };

const backButtonStyle = { display: 'flex', alignItems: 'center', gap: '6px', padding: '12px 20px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' };
const draftButtonStyle = { display: 'flex', alignItems: 'center', gap: '6px', padding: '12px 20px', backgroundColor: '#fff', color: '#2563eb', border: '1px solid #2563eb', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' };
const publishButtonStyle = { display: 'flex', alignItems: 'center', gap: '6px', padding: '12px 25px', backgroundColor: '#059669', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' };

export default ReferencesForm;