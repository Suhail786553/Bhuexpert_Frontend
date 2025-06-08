"use client";
import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faGraduationCap,
  faBriefcase,
  faFileAlt,
  faCheckCircle,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

const ApplicationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    personal: { name: "", email: "", phone: "" },
    education: { university: "", degree: "", graduation: "" },
    experience: { skills: "", projects: "", github: "" },
    resume: null
  });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc", ".docx"]
    },
    onDrop: acceptedFiles => {
      setFormData({ ...formData, resume: acceptedFiles[0] });
    }
  });

  const steps = [
    { id: 1, title: "Personal Info", icon: faUser },
    { id: 2, title: "Education", icon: faGraduationCap },
    { id: 3, title: "Experience", icon: faBriefcase },
    { id: 4, title: "Resume", icon: faFileAlt }
  ];

  // const handleSubmit = (e) => {

  //   e.preventDefault();
  //   if (currentStep < 4) {
  //     setCurrentStep(currentStep + 1);
  //   } else {
  //     console.log("Form submitted:", formData);
  //     setCurrentStep(5);
  //   }
  // };
// In ApplicationForm.js, update the handleSubmit function

const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (currentStep < 4) {
    setCurrentStep(currentStep + 1);
    return;
  }
   

  try {
    const formPayload = new FormData();
    formPayload.append('data', JSON.stringify(formData));
    if (formData.resume) {
      formPayload.append('resume', formData.resume);
    }
    const API_BASE_URL = 'http://localhost:5001';
    const response = await fetch(`${API_BASE_URL}/api/apply`, {
      method: 'POST',
      body: formPayload,
    });

    if (!response.ok) throw new Error('Submission failed');
    
    setCurrentStep(5);
  } catch (error) {
    console.error('Submission error:', error);
    alert('Failed to submit application. Please try again.');
  }
};
  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleInputChange = (section, field, value) => {
    setFormData({
      ...formData,
      [section]: { ...formData[section], [field]: value }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Enhanced Progress Stepper */}
        <div className="mb-16">
          <nav aria-label="Progress">
            <ol className="flex items-center justify-between">
              {steps.map((step, index) => (
                <li key={step.id} className="relative flex-1">
                  <div className="flex flex-col items-center">
                    {/* Connection line */}
                    {index !== 0 && (
                      <div className="absolute left-1/8 -translate-x-1/2 top-5 w-full">
                        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-blue-600 rounded-full transition-all duration-500 ${currentStep > step.id
                                ? 'w-full'
                                : currentStep === step.id
                                  ? 'w-1/2'
                                  : 'w-0'
                              }`}
                          />
                        </div>
                      </div>
                    )}

                    {/* Step circle */}
                    <div className="relative z-10">
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${currentStep >= step.id
                            ? "bg-blue-600 shadow-lg shadow-blue-100"
                            : "bg-white border-2 border-gray-300"
                          }`}
                      >
                        <FontAwesomeIcon
                          icon={step.icon}
                          className={`text-lg ${currentStep >= step.id ? "text-white" : "text-gray-400"
                            }`}
                        />
                      </div>
                    </div>

                    {/* Step title */}
                    <span
                      className={`mt-4 text-sm font-semibold ${currentStep >= step.id ? "text-blue-600" : "text-gray-500"
                        }`}
                    >
                      {step.title}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {currentStep === 5 ? (
          /* Enhanced Confirmation Screen */
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-blue-100 text-center">
            <div className="animate-bounce-in">
              <FontAwesomeIcon
                icon={faCheckCircle}
                className="text-green-500 text-6xl mb-6 animate-scale-in"
              />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Application Submitted Successfully! 🎉
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
              Thank you for applying to our internship program. We've sent a confirmation
              email to your address. Our team will review your application and get back
              to you within 3-5 business days.
            </p>

            <div className="bg-blue-50 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-800 mb-4">
                Next Steps in Your Journey
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-blue-600 font-medium">1</span>
                  </div>
                  <span className="text-gray-700">Initial Screening & Profile Review</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-blue-600 font-medium">2</span>
                  </div>
                  <span className="text-gray-700">Technical Skills Assessment</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-blue-600 font-medium">3</span>
                  </div>
                  <span className="text-gray-700">Final Interview & Onboarding</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-gray-600 mb-4">
                Follow us for updates and career tips
              </p>
              <div className="flex justify-center gap-4">
                <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <i className="fab fa-linkedin-in"></i>
                  LinkedIn
                </button>
                <button className="px-5 py-2.5 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2">
                  <i className="fab fa-twitter"></i>
                  Twitter
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Enhanced Form Sections */
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl border border-blue-100">
            {currentStep === 1 && (
              <div className="space-y-8">
                <div className="mb-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h3>
                  <p className="text-gray-500">Let's start with your basic details</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                      placeholder="John Doe"
                      value={formData.personal.name}
                      onChange={(e) => handleInputChange("personal", "name", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                        placeholder="john@example.com"
                        value={formData.personal.email}
                        onChange={(e) => handleInputChange("personal", "email", e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                        placeholder="+1 234 567 890"
                        value={formData.personal.phone}
                        onChange={(e) => handleInputChange("personal", "phone", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Similar enhanced structure for other steps */}
            {/* Education Section */}
            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="mb-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Education Details</h3>
                  <p className="text-gray-500">Tell us about your academic background</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      University/Institution
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                      placeholder="University of Technology"
                      value={formData.education.university}
                      onChange={(e) => handleInputChange("education", "university", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Degree Program
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <select
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white"
                        value={formData.education.degree}
                        onChange={(e) => handleInputChange("education", "degree", e.target.value)}
                      >
                        <option value="">Select Degree</option>
                        <option>Bachelor's Degree</option>
                        <option>Master's Degree</option>
                        <option>PhD</option>
                        <option>Diploma</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Graduation Date
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="month"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                        value={formData.education.graduation}
                        onChange={(e) => handleInputChange("education", "graduation", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Experience Section */}
            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="mb-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Professional Experience</h3>
                  <p className="text-gray-500">Share your technical background and achievements</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Technical Skills
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                      placeholder="JavaScript, Python, React, Node.js"
                      value={formData.experience.skills}
                      onChange={(e) => handleInputChange("experience", "skills", e.target.value)}
                    />
                    <p className="text-sm text-gray-500 mt-2">Separate skills with commas</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Projects Overview
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                      placeholder="Describe your key projects, role, and technologies used..."
                      value={formData.experience.projects}
                      onChange={(e) => handleInputChange("experience", "projects", e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      GitHub/Portfolio URL
                      <span className="text-gray-500 ml-1">(optional)</span>
                    </label>
                    <input
                      type="url"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                      placeholder="https://github.com/yourprofile"
                      value={formData.experience.github}
                      onChange={(e) => handleInputChange("experience", "github", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-8">
                <div className="mb-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Upload Your Resume</h3>
                  <p className="text-gray-500">PDF or DOC/DOCX files (Max 5MB)</p>
                </div>

                <div
                  {...getRootProps()}
                  className={`group border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${isDragActive
                      ? "border-blue-500 bg-blue-50 scale-[1.02]"
                      : "border-gray-200 hover:border-blue-400"
                    }`}
                >
                  <input {...getInputProps()} />
                  <div className="space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4 transition-all group-hover:bg-blue-200">
                      <FontAwesomeIcon
                        icon={faFileAlt}
                        className={`text-3xl ${isDragActive ? "text-blue-600" : "text-gray-400"
                          } transition-colors`}
                      />
                    </div>
                    <p className="text-gray-600 font-medium">
                      {formData.resume ? (
                        <>
                          Selected: <span className="text-blue-600">{formData.resume.name}</span>
                        </>
                      ) : isDragActive ? (
                        "Drop to upload resume"
                      ) : (
                        "Drag & drop files or browse"
                      )}
                    </p>
                    <p className="text-sm text-gray-500">
                      We support PDF, DOC, and DOCX formats
                    </p>
                  </div>
                </div>

                {formData.resume && (
                  <div className="bg-green-50 p-4 rounded-xl flex items-center gap-3 border border-green-100">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-600" />
                    <span className="text-green-700 font-medium">
                      File uploaded successfully
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Enhanced Form Navigation */}
            <div className="mt-12 flex justify-between items-center border-t border-gray-100 pt-8">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium flex items-center gap-2 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Previous Step
                </button>
              )}
              <button
                type="submit"
                className="ml-auto px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium flex items-center gap-2 transition-all transform hover:scale-[1.02] shadow-sm hover:shadow-md"
              >
                {currentStep === 4 ? "Submit Application" : "Continue"}
                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ApplicationForm;