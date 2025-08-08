import React, { useState } from "react";

import toast from "react-hot-toast";
import CustomBtn from "./CustomBtn";
import { ChevronDown, ChevronUp, AlertCircle } from "lucide-react";
import { generateFakeNewsReport } from "@/model/fndModel";

const ReportSection = ({ newsData }) => {
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    textual: false,
    source: false,
    overall: false,
  });

  const handleGenerateReport = async () => {
    if (!newsData) {
      toast.error("Please provide complete news data (text, headline, and URL)");
      return;
    }

    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const response = await generateFakeNewsReport(newsData);
      setReport(response.fake_news_report);
      toast.success("Report generated successfully!");
    } catch (err) {
      setError(err.message || "Failed to generate report");
      toast.error("Error generating report. Please try again.");
      console.error("Report generation error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const renderList = (items, renderItem) => (
    <ul className="list-disc pl-6 space-y-2">
      {items.map((item, index) => (
        <li key={index} className="text-gray-700">{renderItem(item)}</li>
      ))}
    </ul>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl p-6 md:p-8 transform transition-all hover:shadow-3xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-purple-500 bg-clip-text">
            Fake News Detection Report
          </h1>
          <CustomBtn
            onClick={handleGenerateReport}
            disabled={isLoading}
            className="bg-theme-purple py-2 rounded-full px-5 text-white cursor-pointer 
                       font-semibold tracking-wide shadow-lg transition-all duration-300
                       hover:bg-opacity-90 hover:scale-105 hover:shadow-[0_0_20px_rgba(147,51,234,0.7)]
                       active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                Generating...
              </span>
            ) : (
              "🔮 Generate Report With AI"
            )}
          </CustomBtn>
        </div>

        <hr className="mb-8 border-purple-200" />

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg flex items-center">
            <AlertCircle className="w-6 h-6 mr-2" />
            <span>{error}</span>
          </div>
        )}

        {/* Report Display */}
        {report && (
          <div className="space-y-8">
            {/* Textual and Linguistic Analysis */}
            <div className="bg-purple-50/50 p-6 rounded-xl shadow-md transition-all duration-300 hover:bg-purple-100">
              <button
                onClick={() => toggleSection("textual")}
                className="w-full flex justify-between items-center text-xl font-semibold text-purple-500"
              >
                Textual & Linguistic Analysis
                {expandedSections.textual ? (
                  <ChevronUp className="w-6 h-6" />
                ) : (
                  <ChevronDown className="w-6 h-6" />
                )}
              </button>
              {expandedSections.textual && (
                <div className="mt-4 space-y-6">
                  {/* Sentiment Analysis */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Sentiment Analysis</h3>
                    <p><strong>Tone:</strong> {report.textual_linguistic_analysis.sentiment_analysis.tone}</p>
                    <p><strong>Emotional Score:</strong> {report.textual_linguistic_analysis.sentiment_analysis.emotional_score.toFixed(2)}</p>
                    <p><strong>Emotional Indicators:</strong></p>
                    {renderList(report.textual_linguistic_analysis.sentiment_analysis.emotional_indicators, (item) => item)}
                    <p><strong>Assessment:</strong> {report.textual_linguistic_analysis.sentiment_analysis.assessment}</p>
                  </div>
                  {/* Writing Style and Readability */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Writing Style & Readability</h3>
                    <p><strong>Vocabulary Complexity:</strong> {report.textual_linguistic_analysis.writing_style_readability.vocabulary_complexity}</p>
                    <p><strong>Grammar/Spelling Errors:</strong> {report.textual_linguistic_analysis.writing_style_readability.grammar_spelling.error_count}</p>
                    {report.textual_linguistic_analysis.writing_style_readability.grammar_spelling.error_examples.length > 0 && (
                      <>
                        <p><strong>Error Examples:</strong></p>
                        {renderList(report.textual_linguistic_analysis.writing_style_readability.grammar_spelling.error_examples, (item) => item)}
                      </>
                    )}
                    <p><strong>Tone Analysis:</strong> {report.textual_linguistic_analysis.writing_style_readability.tone_analysis}</p>
                    <p><strong>Readability Score:</strong> {report.textual_linguistic_analysis.writing_style_readability.readability_score.toFixed(1)}</p>
                  </div>
                  {/* Named Entity Recognition */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Named Entity Recognition</h3>
                    {report.textual_linguistic_analysis.named_entity_recognition.entities.length > 0 ? (
                      renderList(report.textual_linguistic_analysis.named_entity_recognition.entities, (entity) => (
                        <div>
                          <p><strong>Entity:</strong> {entity.entity} ({entity.type})</p>
                          <p><strong>Verification Status:</strong> {entity.verification_status}</p>
                          <p><strong>Details:</strong> {entity.verification_details}</p>
                        </div>
                      ))
                    ) : (
                      <p>No entities detected.</p>
                    )}
                  </div>
                  {/* Semantic Consistency */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Semantic Consistency</h3>
                    <p><strong>Consistent:</strong> {report.textual_linguistic_analysis.semantic_consistency.is_consistent ? "Yes" : "No"}</p>
                    {report.textual_linguistic_analysis.semantic_consistency.contradictions.length > 0 && (
                      <>
                        <p><strong>Contradictions:</strong></p>
                        {renderList(report.textual_linguistic_analysis.semantic_consistency.contradictions, (item) => item)}
                      </>
                    )}
                    <p><strong>Assessment:</strong> {report.textual_linguistic_analysis.semantic_consistency.assessment}</p>
                  </div>
                  {/* Clickbait Detection */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Clickbait Detection</h3>
                    <p><strong>Is Clickbait:</strong> {report.textual_linguistic_analysis.clickbait_detection.is_clickbait ? "Yes" : "No"}</p>
                    {report.textual_linguistic_analysis.clickbait_detection.clickbait_indicators.length > 0 && (
                      <>
                        <p><strong>Clickbait Indicators:</strong></p>
                        {renderList(report.textual_linguistic_analysis.clickbait_detection.clickbait_indicators, (item) => item)}
                      </>
                    )}
                    <p><strong>Assessment:</strong> {report.textual_linguistic_analysis.clickbait_detection.assessment}</p>
                  </div>
                  {/* Source Citation Analysis */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Source Citation Analysis</h3>
                    {report.textual_linguistic_analysis.source_citation_analysis.sources_cited.length > 0 ? (
                      renderList(report.textual_linguistic_analysis.source_citation_analysis.sources_cited, (source) => (
                        <div>
                          <p><strong>Source:</strong> {source.source}</p>
                          <p><strong>Credibility:</strong> {source.credibility}</p>
                          <p><strong>Context Usage:</strong> {source.context_usage}</p>
                        </div>
                      ))
                    ) : (
                      <p>No sources cited.</p>
                    )}
                    <p><strong>Assessment:</strong> {report.textual_linguistic_analysis.source_citation_analysis.assessment}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Source and Contextual Analysis */}
            <div className="bg-purple-50/50 p-6 rounded-xl shadow-md transition-all duration-300 hover:bg-purple-100">
              <button
                onClick={() => toggleSection("source")}
                className="w-full flex justify-between items-center text-xl font-semibold text-purple-500"
              >
                Source & Contextual Analysis
                {expandedSections.source ? (
                  <ChevronUp className="w-6 h-6" />
                ) : (
                  <ChevronDown className="w-6 h-6" />
                )}
              </button>
              {expandedSections.source && (
                <div className="mt-4 space-y-6">
                  {/* Source Credibility */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Source Credibility</h3>
                    <p><strong>Publisher:</strong> {report.source_contextual_analysis.source_credibility.publisher}</p>
                    <p><strong>Reputation Score:</strong> {report.source_contextual_analysis.source_credibility.reputation_score}</p>
                    {report.source_contextual_analysis.source_credibility.known_issues.length > 0 && (
                      <>
                        <p><strong>Known Issues:</strong></p>
                        {renderList(report.source_contextual_analysis.source_credibility.known_issues, (item) => item)}
                      </>
                    )}
                  </div>
                  {/* Author Credibility */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Author Credibility</h3>
                    <p><strong>Author:</strong> {report.source_contextual_analysis.author_credibility.author_name}</p>
                    <p><strong>Verified:</strong> {report.source_contextual_analysis.author_credibility.is_verified ? "Yes" : "No"}</p>
                    <p><strong>History:</strong> {report.source_contextual_analysis.author_credibility.author_history}</p>
                  </div>
                  {/* Cross-Referencing */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Cross-Referencing</h3>
                    {report.source_contextual_analysis.cross_referencing.matching_sources.length > 0 ? (
                      renderList(report.source_contextual_analysis.cross_referencing.matching_sources, (source) => (
                        <div>
                          <p><strong>Source:</strong> {source.source}</p>
                          <p><strong>Consistency:</strong> {source.consistency}</p>
                        </div>
                      ))
                    ) : (
                      <p>No matching sources found.</p>
                    )}
                    <p><strong>Assessment:</strong> {report.source_contextual_analysis.cross_referencing.assessment}</p>
                  </div>
                  {/* Fact-Checking */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">Fact-Checking</h3>
                    {report.source_contextual_analysis.fact_checking.fact_check_results.length > 0 ? (
                      renderList(report.source_contextual_analysis.fact_checking.fact_check_results, (result) => (
                        <div>
                          <p><strong>Fact-Check Site:</strong> {result.fact_check_site}</p>
                          <p><strong>Claim:</strong> {result.claim}</p>
                          <p><strong>Verdict:</strong> {result.verdict}</p>
                          <p><strong>Details:</strong> {result.details}</p>
                        </div>
                      ))
                    ) : (
                      <p>No fact-checking results available.</p>
                    )}
                    <p><strong>Disinformation Campaign:</strong> {report.source_contextual_analysis.fact_checking.disinformation_campaign.is_linked ? "Yes" : "No"}</p>
                    {report.source_contextual_analysis.fact_checking.disinformation_campaign.is_linked && (
                      <p><strong>Campaign Details:</strong> {report.source_contextual_analysis.fact_checking.disinformation_campaign.campaign_details}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Overall Assessment */}
            <div className="bg-purple-50/50 p-6 rounded-xl shadow-md transition-all duration-300 hover:bg-purple-100">
              <button
                onClick={() => toggleSection("overall")}
                className="w-full flex justify-between items-center text-xl font-semibold text-purple-500"
              >
                Overall Assessment
                {expandedSections.overall ? (
                  <ChevronUp className="w-6 h-6" />
                ) : (
                  <ChevronDown className="w-6 h-6" />
                )}
              </button>
              {expandedSections.overall && (
                <div className="mt-4 space-y-4">
                  <p><strong>Credibility Score:</strong> {report.overall_assessment.credibility_score.toFixed(2)}</p>
                  <p><strong>Summary:</strong> {report.overall_assessment.summary}</p>
                  <p><strong>Recommendation:</strong> {report.overall_assessment.recommendation}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportSection;