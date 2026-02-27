import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

export const analyzeResume = async (
  resumeText: string | null, 
  jobDescription: string, 
  resumeFile?: { data: string, mimeType: string }
) => {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const promptText = `
    Analyze the provided resume against the job description.
    
    Job Description:
    ${jobDescription}
    
    Provide a detailed analysis in JSON format with the following structure:
    {
      "score": number (0-100),
      "skillsMatch": {
        "matched": string[],
        "missing": string[]
      },
      "swot": {
        "strengths": string[],
        "weaknesses": string[]
      },
      "weaknessRoadmap": [
        {
          "weakness": string,
          "steps": string[],
          "estimatedTime": string,
          "learningLink": string (A Google search URL for learning this skill)
        }
      ],
      "relatedJobRoles": [
        {
          "role": string,
          "reason": string
        }
      ],
      "recommendations": string[]
    }
  `;

  const parts: any[] = [];
  
  if (resumeFile) {
    parts.push({
      inlineData: {
        data: resumeFile.data,
        mimeType: resumeFile.mimeType
      }
    });
  }

  if (resumeText) {
    parts.push({ text: `Resume Text Content:\n${resumeText}` });
  }

  parts.push({ text: promptText });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          skillsMatch: {
            type: Type.OBJECT,
            properties: {
              matched: { type: Type.ARRAY, items: { type: Type.STRING } },
              missing: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["matched", "missing"]
          },
          swot: {
            type: Type.OBJECT,
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["strengths", "weaknesses"]
          },
          weaknessRoadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                weakness: { type: Type.STRING },
                steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                estimatedTime: { type: Type.STRING },
                learningLink: { type: Type.STRING, description: "A Google search URL for learning this skill" }
              },
              required: ["weakness", "steps", "estimatedTime", "learningLink"]
            }
          },
          relatedJobRoles: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                role: { type: Type.STRING },
                reason: { type: Type.STRING }
              },
              required: ["role", "reason"]
            }
          },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["score", "skillsMatch", "swot", "weaknessRoadmap", "relatedJobRoles", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
