
import React, { useState, useCallback } from 'react';
import { ReportCategory, AnalysisResult } from '../types';
import { analyzeReport } from '../services/geminiService';
import Spinner from './Spinner';
import ShieldIcon from './icons/ShieldIcon';

const ReportForm: React.FC = () => {
  const [category, setCategory] = useState<ReportCategory>(ReportCategory.HUMAN_RIGHTS);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const validateForm = () => {
    if (!description.trim()) {
      return "Description is required.";
    }
    if (description.length < 50) {
      return "Please provide a more detailed description (at least 50 characters).";
    }
    return "";
  };
  
  const resetForm = () => {
      setCategory(ReportCategory.HUMAN_RIGHTS);
      setDescription('');
      setLocation('');
      setFiles([]);
      setError('');
      setAnalysisResult(null);
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setAnalysisResult(null);
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    const result = await analyzeReport(description, category);
    setIsLoading(false);

    if (result) {
      if (result.isValidReport) {
        setAnalysisResult(result);
      } else {
        setError("The submitted text appears to be invalid or gibberish. Please submit a genuine report with more detail.");
        setAnalysisResult(null);
      }
    } else {
      setError("Failed to analyze the report. The AI service may be unavailable. Please try again later.");
    }
  }, [description, category]);

  const renderAnalysisResult = () => {
    if (!analysisResult) return null;

    return (
      <div className="mt-8 p-6 bg-gray-800 rounded-lg border border-gray-700 animate-fade-in">
        <h2 className="text-2xl font-bold text-blue-400 mb-4">Analysis Complete</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Risk Assessment</h3>
            {analysisResult.riskCategory ? (
                <p className={`px-3 py-1 inline-block rounded-full text-sm font-medium ${analysisResult.riskCategory === 'High Risk' ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                {analysisResult.riskCategory}
                </p>
            ) : (
                <p className="text-gray-400">Not available.</p>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Potential Violations</h3>
            <ul className="space-y-2 list-inside text-gray-300">
              {analysisResult.violations && analysisResult.violations.length > 0 
                ? analysisResult.violations.map((v, i) => <li key={i}>{v}</li>)
                : <li>No specific violations identified.</li>
              }
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Suggested Actions</h3>
            <ul className="space-y-2 list-inside text-gray-300">
              {analysisResult.suggestedActions && analysisResult.suggestedActions.length > 0 
                ? analysisResult.suggestedActions.map((a, i) => <li key={i}>{a}</li>)
                : <li>No specific actions suggested.</li>
              }
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Summary for Media</h3>
            <textarea
              readOnly
              className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md text-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              rows={4}
              value={analysisResult.mediaSummary || 'No summary available.'}
            />
            {analysisResult.mediaSummary && (
                <button 
                onClick={() => navigator.clipboard.writeText(analysisResult.mediaSummary!)}
                className="mt-2 px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                >
                Copy Summary
                </button>
            )}
          </div>
        </div>
         <button onClick={resetForm} className="mt-8 w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out">
            Submit Another Report
        </button>
      </div>
    );
  };
  
  if (analysisResult) {
    return renderAnalysisResult();
  }


  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-gray-800 rounded-lg shadow-xl border border-gray-700">
      <div className="text-center mb-6">
        <ShieldIcon className="h-12 w-12 text-blue-400 mx-auto" />
        <h1 className="text-3xl font-bold text-white mt-2">Submit an Anonymous Report</h1>
        <p className="text-gray-400 mt-2">Your identity is protected. Provide details to help us understand the situation.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-1">
            Report Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ReportCategory)}
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {Object.values(ReportCategory).map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
            Detailed Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            rows={8}
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Describe the incident in detail. Include what happened, who was involved, when and where it occurred. Do not include your personal information."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-1">
            Location (Optional, for mapping)
          </label>
          <input
            type="text"
            id="location"
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="e.g., City, State, or Neighborhood. Be general to protect anonymity."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="evidence" className="block text-sm font-medium text-gray-300 mb-1">
            Upload Evidence (Optional)
          </label>
          <input
            type="file"
            id="evidence"
            multiple
            onChange={handleFileChange}
            className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600/20 file:text-blue-300 hover:file:bg-blue-600/30"
          />
          <p className="text-xs text-gray-500 mt-1">Images, documents, videos are accepted.</p>
        </div>

        {/* Placeholder for reCAPTCHA */}
        <div className="flex items-center p-3 bg-gray-900 border border-gray-700 rounded-md">
            <input id="recaptcha" type="checkbox" className="h-6 w-6 rounded border-gray-500 bg-gray-700 text-blue-500 focus:ring-blue-600"/>
            <label htmlFor="recaptcha" className="ml-3 text-gray-300">I am not a robot</label>
            <p className="ml-auto text-xs text-gray-500">reCAPTCHA</p>
        </div>
        
        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out disabled:bg-blue-800 disabled:cursor-not-allowed"
          >
            {isLoading ? <Spinner /> : 'Analyze Report Anonymously'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReportForm;