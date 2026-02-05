
import { GoogleGenAI } from "@google/genai";

// Standard initialization using the provided environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a performance review summary for an individual employee.
 */
export const generatePerformanceReview = async (employeeName: string, role: string, projects: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a brief, professional performance review for ${employeeName}, a ${role}. 
      They are currently working on these projects: ${projects.join(', ')}. 
      Include a summary of strengths and one area for growth. Keep it under 150 words.`,
      config: {
        temperature: 0.7,
        systemInstruction: "You are the Nexus Intelligence Engine, a sophisticated corporate analyst.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Nexus Intelligence Error:", error);
    return "The intelligence engine encountered an error generating this review.";
  }
};

/**
 * Provides a strategic summary for a specific department.
 */
export const generateTeamSummary = async (department: string, staffCount: number, activeProjects: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a strategic performance summary for the ${department} department.
      Context: ${staffCount} staff members across initiatives: ${activeProjects.join(', ')}.
      Highlight team synergy and a leadership roadmap. Max 180 words.`,
      config: {
        temperature: 0.75,
        systemInstruction: "You are a senior operational consultant for Nexus Core.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Nexus Intelligence Error:", error);
    return "Departmental analysis is currently unavailable.";
  }
};

/**
 * Analyzes global workforce data to provide executive-level bullet points.
 */
export const generateExecutiveSummary = async (summary: { totalEmployees: number, departments: string, avgSalary: number }) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this workforce telemetry:
      Total Staff: ${summary.totalEmployees}
      Departments: ${summary.departments}
      Avg Salary: $${summary.avgSalary}
      
      Provide 3 strategic executive bullet points on workforce health. Max 200 words.`,
      config: {
        temperature: 0.8,
        systemInstruction: "You are the Nexus AI Strategy Director.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Nexus Intelligence Error:", error);
    return "Executive intelligence engine is offline. Please retry.";
  }
};

/**
 * Suggests quick workforce optimization strategies based on scale.
 */
export const suggestWorkforceOptimization = async (employeesCount: number, projectsCount: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on an organization with ${employeesCount} employees and ${projectsCount} active projects, 
      provide 3 quick strategy bullet points for workforce optimization.`,
      config: {
        temperature: 0.5,
        systemInstruction: "You are the Nexus Intelligence Engine providing rapid strategic insights.",
      }
    });
    return response.text;
  } catch (error) {
    return "Could not load strategic suggestions at this time.";
  }
};
