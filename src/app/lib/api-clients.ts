type FetchOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: any;
  headers?: Record<string, string>;
};

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

class ApiClient {
  private async fetch<T>(endpoint: string, options: FetchOptions): Promise<T> {
    const { method = "GET", body = {}, headers = {} } = options;
    const defaultHeaders = {
      "Content-Type": "application/json",
      ...headers,
    };

    if (!BASE_URL || !BASE_URL?.trim()) {
      throw new Error("Failed to read base url !");
    }

    const response = await fetch(`${BASE_URL}/${endpoint}`, {
      method: method,
      headers: {
        ...defaultHeaders,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    return await response.json();
  }
}

const apiclient = new ApiClient();

export default apiclient;
