const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

type ApiOptions = RequestInit & {
  headers?: Record<string, string>;
};

const apiRequest = async <T = unknown>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Something went wrong");
    }

    return result as T;
  } catch (error) {
    console.error("API Error:", error instanceof Error ? error.message : error);
    throw error;
  }
};

// CREATE
export const apiCreate = <T = unknown>(
  endpoint: string,
  data: unknown,
): Promise<T> =>
  apiRequest<T>(endpoint, {
    method: "POST",
    body: JSON.stringify(data),
  });

// READ ALL / READ ONE
export const apiGet = <T = unknown>(endpoint: string): Promise<T> =>
  apiRequest<T>(endpoint, {
    method: "GET",
  });

// UPDATE
export const apiUpdate = <T = unknown>(
  endpoint: string,
  data: unknown,
): Promise<T> =>
  apiRequest<T>(endpoint, {
    method: "PUT",
    body: JSON.stringify(data),
  });

// DELETE
export const apiDelete = <T = unknown>(endpoint: string): Promise<T> =>
  apiRequest<T>(endpoint, {
    method: "DELETE",
  });

export default apiRequest;
