import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';
import { FiFileText, FiEdit3, FiUploadCloud } from "react-icons/fi";

const FileUploadForm = ({onNext}) => {
  const [pdf, setPdf] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const navigate = useNavigate();

  // Dropzone for PDF
  const { getRootProps: getPdfProps, getInputProps: getPdfInput } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    onDrop: (files) => setPdf(files[0]),
  });

  // Dropzone for Thumbnail
  const { getRootProps: getThumbProps, getInputProps: getThumbInput } = useDropzone({
    accept: { 'image/*': ['.jpeg', '.png', '.jpg'] },
    onDrop: (files) => setThumbnail(files[0]),
  });

  return (
    <div style={containerStyle}>
      <h2 style={{ color: '#1e3a8a', marginBottom: '20px' }}>Document Upload</h2>

      {/* PDF Field */}
      <div style={fieldContainer}>
        <label style={labelStyle}><FiFileText style={iconInline} /> Select PDF <span style={{ color: 'red' }}>*</span></label>
        <div {...getPdfProps()} style={dropzoneStyle}>
          <input {...getPdfInput()} />
          <FiUploadCloud size={30} color="#3b82f6" />
          <p style={dropzoneText}>Drag & drop PDF here, or click to browse</p>
          {pdf && <span style={fileName}>{pdf.name}</span>}
        </div>
        {pdf && (
          <div style={previewContainer}>
             <iframe src={URL.createObjectURL(pdf)} title="PDF Preview" style={pdfPreview} />
          </div>
        )}
      </div>

      {/* Thumbnail Field */}
      <div style={fieldContainer}>
        <label style={labelStyle}><FiEdit3 style={iconInline} /> Select Thumbnail <span style={{ color: 'red' }}>*</span></label>
        <div {...getThumbProps()} style={dropzoneStyle}>
          <input {...getThumbInput()} />
          <FiUploadCloud size={30} color="#3b82f6" />
          <p style={dropzoneText}>Drag & drop image here, or click to browse</p>
        </div>
        {thumbnail && (
          <div style={thumbPreviewContainer}>
            <img src={URL.createObjectURL(thumbnail)} alt="Thumb Preview" style={thumbImage} />
          </div>
        )}
      </div>

      {/* Navigation Button */}
      <div style={footerStyle}>
       <button onClick={onNext} style={{ marginTop: '20px' }}>
        Next Step
      </button>
      </div>
    </div>
  );
};

// --- Styles ---
const containerStyle = {
  maxWidth: '700px',
  margin: '40px auto',
  padding: '30px',
  borderRadius: '12px',
  //boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  backgroundColor:"linear-gradient(to right, #f5f5f5, #eaeaea)",
  fontFamily: 'sans-serif'
};

const fieldContainer = { marginBottom: '25px' };

const labelStyle = {
  display: 'block',
  fontWeight: '600',
  marginBottom: '8px',
  color: '#1e40af',
  fontSize: '15px'
};

const iconInline = { marginRight: '8px', verticalAlign: 'middle' };

const dropzoneStyle = {
  border: '2px dashed #bfdbfe',
  borderRadius: '8px',
  padding: '30px',
  textAlign: 'center',
  cursor: 'pointer',
  backgroundColor: '#eff6ff',
  transition: 'border-color 0.3s ease'
};

const dropzoneText = { color: '#60a5fa', margin: '10px 0', fontSize: '14px' };

const fileName = { color: '#1e40af', fontWeight: 'bold', fontSize: '13px' };

const previewContainer = { marginTop: '15px', border: '1px solid #dbeafe', borderRadius: '8px', overflow: 'hidden' };

const pdfPreview = { width: '100%', height: '250px', border: 'none' };

const thumbPreviewContainer = { marginTop: '10px' };

const thumbImage = { width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #3b82f6' };

const footerStyle = { display: 'flex', justifyContent: 'flex-end', marginTop: '20px' };

const buttonStyle = {
  padding: '12px 35px',
  backgroundColor: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'background 0.2s'
};

export default FileUploadForm;