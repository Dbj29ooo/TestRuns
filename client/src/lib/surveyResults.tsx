import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SurveyResponse {
  id: string;
  timestamp: string;
  answers: Record<string, any>;
}

interface SurveyResultsContextType {
  responses: SurveyResponse[];
  addResponse: (answers: Record<string, any>) => void;
  deleteResponse: (id: string) => void;
  clearAll: () => void;
}

const SurveyResultsContext = createContext<SurveyResultsContextType | undefined>(undefined);

export function SurveyResultsProvider({ children }: { children: ReactNode }) {
  const [responses, setResponses] = useState<SurveyResponse[]>([]);

  // Load responses from localStorage on mount
  useEffect(() => {
    const savedResponses = localStorage.getItem("survey_responses");
    if (savedResponses) {
      try {
        setResponses(JSON.parse(savedResponses));
      } catch (e) {
        console.error("Failed to load survey responses", e);
      }
    }
  }, []);

  const addResponse = (answers: Record<string, any>) => {
    const newResponse: SurveyResponse = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      answers,
    };
    const updatedResponses = [newResponse, ...responses];
    setResponses(updatedResponses);
    localStorage.setItem("survey_responses", JSON.stringify(updatedResponses));
  };

  const deleteResponse = (id: string) => {
    const updatedResponses = responses.filter((r) => r.id !== id);
    setResponses(updatedResponses);
    localStorage.setItem("survey_responses", JSON.stringify(updatedResponses));
  };

  const clearAll = () => {
    setResponses([]);
    localStorage.removeItem("survey_responses");
  };

  return (
    <SurveyResultsContext.Provider value={{ responses, addResponse, deleteResponse, clearAll }}>
      {children}
    </SurveyResultsContext.Provider>
  );
}

export function useSurveyResults() {
  const context = useContext(SurveyResultsContext);
  if (context === undefined) {
    throw new Error("useSurveyResults must be used within SurveyResultsProvider");
  }
  return context;
}
