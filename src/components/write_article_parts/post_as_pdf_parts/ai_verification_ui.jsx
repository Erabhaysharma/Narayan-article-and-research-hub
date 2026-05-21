import React from 'react';
import { FiCheckCircle, FiAlertTriangle, FiArrowLeft, FiSend } from "react-icons/fi";

const AIVerification = ({ results = null, loading = false, onBack, onFinalPost }) => {

  const aiPercent = results?.aiPercent ?? 0;
  const isPostable = results?.isPostable ?? false;
  const message = results?.message ?? "Waiting for AI analysis...";

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (aiPercent / 100) * circumference;

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>AI Content Verification</h2>
      <p style={subHeaderStyle}>
        Our model is analyzing your PDF for authenticity and sense.
      </p>

      <div style={resultCard}>

        {/* Loader State */}
        {loading ? (
          <div style={{ padding: "40px", color: "#64748b" }}>
            Checking content with AI...
          </div>
        ) : (
          <>
            {/* Circular Progress */}
            <div style={chartWrapper}>
              <svg width="160" height="160">
                <circle
                  cx="80" cy="80" r={radius}
                  stroke="#e2e8f0"
                  strokeWidth="12"
                  fill="transparent"
                />
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke={aiPercent > 50 ? "#ef4444" : "#3b82f6"}
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={circumference}
                  style={{
                    strokeDashoffset,
                    transition: "stroke-dashoffset 1s ease-out",
                    strokeLinecap: "round"
                  }}
                  transform="rotate(-90 80 80)"
                />
              </svg>

              <div style={percentageText}>
                <span style={{ fontSize: '28px', fontWeight: 'bold' }}>
                  {aiPercent}%
                </span>
                <span style={{ fontSize: '12px', color: '#64748b' }}>
                  AI Content
                </span>
              </div>
            </div>

            {/* Status */}
            <div
              style={{
                ...statusBox,
                backgroundColor: isPostable ? '#f0fdf4' : '#fef2f2'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                {isPostable ? (
                  <FiCheckCircle color="#16a34a" size={24} />
                ) : (
                  <FiAlertTriangle color="#dc2626" size={24} />
                )}

                <h3 style={{ margin: 0, color: isPostable ? '#166534' : '#991b1b' }}>
                  {isPostable ? "Ready to Post" : "Action Required"}
                </h3>
              </div>

              <p style={{ margin: 0, color: '#475569', lineHeight: '1.5' }}>
                {message}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div style={footerStyle}>
        <button
          type="button"
          onClick={onBack}
          style={backButtonStyle}
        >
          <FiArrowLeft /> Back to Edit
        </button>

        {!loading && isPostable && (
          <button
            type="button"
            onClick={onFinalPost}
            style={publishButtonStyle}
          >
            Confirm & Publish
            <FiSend style={{ marginLeft: '8px' }} />
          </button>
        )}
      </div>
    </div>
  );
};


// --- Styles (UNCHANGED) ---
const containerStyle = { maxWidth: '700px', width: '90%', margin: '20px auto', padding: '30px', borderRadius: '16px', backgroundColor: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', fontFamily: 'sans-serif', textAlign: 'center' };
const headerStyle = { color: '#1e3a8a', marginBottom: '8px' };
const subHeaderStyle = { color: '#64748b', fontSize: '14px', marginBottom: '40px' };

const resultCard = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', marginBottom: '40px' };

const chartWrapper = { position: 'relative', width: '160px', height: '160px' };
const percentageText = { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column' };

const statusBox = { width: '100%', padding: '20px', borderRadius: '12px', textAlign: 'left', border: '1px solid #e2e8f0' };

const footerStyle = { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', paddingTop: '20px' };

const backButtonStyle = { display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' };

const publishButtonStyle = { display: 'flex', alignItems: 'center', padding: '12px 32px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' };

export default AIVerification;