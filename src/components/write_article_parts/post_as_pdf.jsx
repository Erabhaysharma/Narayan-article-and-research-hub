import React, { useState } from "react";
import FileUploadForm from "./post_as_pdf_parts/post_pdf";
import DetailsForm from "./post_as_pdf_parts/pdf_title_discp";
import MetadataForm from "./post_as_pdf_parts/category_keyword_author_pdf";
import ReferencesForm from "./post_as_pdf_parts/refrence_pdf";
import  AIVerification from "./post_as_pdf_parts/ai_verification_ui";
const PostAsPdf = () => {

  // Step Controller
  const [step, setStep] = useState(1);

  // Global Form Data (JSON)
  const [formData, setFormData] = useState({
    pdf: null,
    thumbnail: null,
    category: "",
    keyword: "",
    author: "",
    title: "",
    description: "",
    references: []
  });

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const renderStep = () => {
    switch (step) {

      case 1:
        return (
          <FileUploadForm
            data={formData}
            setData={setFormData}
            onNext={nextStep}
          />
        );

      case 2:
        return (
          <DetailsForm
            data={formData}
            setData={setFormData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );

        case 3:
            return(
                <MetadataForm
                data={formData}
                setData={setFormData}
                onNext={nextStep}
                onBack={prevStep}
                />
            )

        case 4:
            return(
                <ReferencesForm
                data={formData}
                setData={setFormData}
                onBack={prevStep}
                onSaveDraft={() => console.log("Draft:", formData)}
                onPublish={() => console.log("Publish:", formData)}
            />
        )
        case 5:
          return(
            <AIVerification
            results={aiResults}
            loading={loading}
            onBack={prevStep}
            onFinalPost={handleFinalSubmit}
    />
  );
          
          

      default:
        return (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <h2>Preview Data</h2>
            <pre>{JSON.stringify(formData, null, 2)}</pre>
          </div>
        );
    }
  };

  return (
    <div>
      {renderStep()}
    </div>
  );
};

export default PostAsPdf;