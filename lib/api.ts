const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

async function fetchAPI<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`;

    console.log('[v0] Fetching:', url);

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('[v0] API error:', data);
      return {
        success: false,
        message: data.message || 'An error occurred',
        error: data.error,
      };
    }

    return data;
  } catch (error) {
    console.error('[v0] Fetch error:', error);

    return {
      success: false,
      message: 'Network error',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export const api = {
  // Contact API endpoints
  contact: {
    submit: (data: ContactFormData) =>
      fetchAPI('/api/contact', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    getAll: () =>
      fetchAPI('/api/contact', {
        method: 'GET',
      }),

    getOne: (id: string) =>
      fetchAPI(`/api/contact/${id}`, {
        method: 'GET',
      }),

    delete: (id: string) =>
      fetchAPI(`/api/contact/${id}`, {
        method: 'DELETE',
      }),
  },

  // Health check
  health: () =>
    fetchAPI('/api/health', {
      method: 'GET',
    }),
};

export default api;
