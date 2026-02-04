
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a placeholder for environments where API_KEY might not be set.
  // In the target runtime, it's assumed to be available.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeReport = async (description: string, category: string): Promise<AnalysisResult | null> => {
  try {
    const prompt = `
      Analyze the following confidential and anonymous whistleblower report.
      The user is seeking help and guidance. This is not a request for legal advice, but for informational analysis.

      Report Category: "${category}"
      Report Description: "${description}"

      Your first task is to determine if the report description is a genuine attempt to report an issue or if it is nonsensical gibberish, spam, or random keyboard typing (e.g., "asdfasdf", "jkljkljkl").

      Based on this initial assessment, provide a response in a single, valid JSON object following these rules:

      - If the report is gibberish, spam, or clearly not a genuine report:
        - Set "isValidReport" to false.
        - Set "violations" to null.
        - Set "suggestedActions" to null.
        - Set "riskCategory" to null.
        - Set "mediaSummary" to null.

      - If the report appears to be a genuine attempt to describe an incident:
        1.  **isValidReport**: Set this to true.
        2.  **violations**: Identify and list potential constitutional, criminal, or civil laws that may have been violated. Be specific if possible. Prefix each with a relevant emoji. If no specific violations can be identified, return an empty array.
        3.  **suggestedActions**: Suggest a list of concrete, actionable steps the reporter can take. Examples: 'Contact a human rights organization', 'Consult with a lawyer specializing in the relevant field', 'Document further evidence securely'. Frame this as helpful suggestions, not legal counsel. Prefix each with a relevant emoji.
        4.  **riskCategory**: Categorize the report's severity as either "High Risk" or "Low Risk". "High Risk" involves immediate threats to life, safety, or major criminal activity. "Low Risk" involves less severe issues.
        5.  **mediaSummary**: Write a concise, neutral, one-paragraph summary of the incident suitable for sharing with a journalist. Remove any personally identifiable information.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
             isValidReport: {
              type: Type.BOOLEAN,
              description: "True if the report is genuine, false if it is spam/gibberish.",
            },
            violations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of potential laws violated. Null if report is invalid.",
            },
            suggestedActions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of suggested actions for the reporter. Null if report is invalid.",
            },
            riskCategory: {
              type: Type.STRING,
              description: "Either 'High Risk', 'Low Risk', or null if report is invalid.",
            },
            mediaSummary: {
              type: Type.STRING,
              description: "A short, neutral summary for media outreach. Null if report is invalid.",
            },
          },
          required: ["isValidReport", "violations", "suggestedActions", "riskCategory", "mediaSummary"],
        },
      },
    });
    
    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Error analyzing report with Gemini API:", error);
    return null;
  }
};