export interface UserProfile {
  age: number | null;
  gender: string | null;
  occupation: string | null;
  income: number | null;
  state: string | null;
}

export interface ExtractProfileResponse {
  success: boolean;
  profile?: UserProfile;
  missingFields?: string[];
  error?: string;
  message?: string;
}

export interface Scheme {
  id: string;
  scheme_name: string;
  description: string;
  category: string[];
  benefits: string[];
  eligibility_criteria: string[];
  required_documents: string[];
  application_process: string;
  official_link: string;
  
  // Internal fields returned by backend
  score?: number;
  rank?: number;
  confidence?: string;
  matchPercentage?: string;
  status?: string;
  matchedCriteria?: string[];
  reason?: string;
}

export interface RecommendationResponse {
  success: boolean;
  totalMatches?: number;
  recommendations?: Scheme[];
  error?: string;
  message?: string;
}

export interface AskYojanaResponse {
  success: boolean;
  schemeId?: string;
  scheme_name?: string;
  answer?: string;
  error?: string;
  message?: string;
}

export interface CompareResponse {
  success: boolean;
  schemes?: Scheme[];
  error?: string;
  message?: string;
}

export interface SchemesResponse {
  success: boolean;
  schemes?: Scheme[];
  error?: string;
  message?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Extracts a structured profile from a natural-language message.
 */
export async function extractProfile(message: string): Promise<ExtractProfileResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/ai/extract-profile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });
    
    return await response.json();
  } catch (error) {
    console.error('API Error (extractProfile):', error);
    return {
      success: false,
      error: 'Network Error',
      message: 'Failed to connect to the server. Please check if the backend is running.',
    };
  }
}

/**
 * Gets all government schemes.
 */
export async function getAllSchemes(): Promise<SchemesResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/schemes`);
    return await response.json();
  } catch (error) {
    console.error('API Error (getAllSchemes):', error);
    return {
      success: false,
      error: 'Network Error',
      message: 'Failed to connect to the server. Please check if the backend is running.',
    };
  }
}

/**
 * Gets scheme recommendations based on a structured user profile.
 */
export async function getRecommendations(profile: Partial<UserProfile>): Promise<RecommendationResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/recommend`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profile),
    });
    
    return await response.json();
  } catch (error) {
    console.error('API Error (getRecommendations):', error);
    return {
      success: false,
      error: 'Network Error',
      message: 'Failed to connect to the server. Please check if the backend is running.',
    };
  }
}

/**
 * Asks the AI a specific question about a specific scheme.
 */
export async function askYojana(schemeId: string, question: string, language: string = 'English'): Promise<AskYojanaResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/ai/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ schemeId, question, language }),
    });
    
    return await response.json();
  } catch (error) {
    console.error('API Error (askYojana):', error);
    return {
      success: false,
      error: 'Network Error',
      message: 'Failed to connect to the server. Please check if the backend is running.',
    };
  }
}

/**
 * Compares two schemes side-by-side.
 */
export async function compareSchemes(schemeIds: [string, string]): Promise<CompareResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/compare`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ schemeIds }),
    });
    
    return await response.json();
  } catch (error) {
    console.error('API Error (compareSchemes):', error);
    return {
      success: false,
      error: 'Network Error',
      message: 'Failed to connect to the server. Please check if the backend is running.',
    };
  }
}
