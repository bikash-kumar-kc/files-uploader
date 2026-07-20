import { headers } from "next/headers";

type IMethodType = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
type IFetchOptions = {
  method?: IMethodType;
  body?: any;
  headers?: Record<string, string>;
};

interface IAuthData {
  email: string;
  password: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

class ApiClient {
  private async fetch<T>(endpoint: string, options: IFetchOptions): Promise<T> {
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

  async register(data: IAuthData, endpoint = "auth/register") {
    const { email, password } = data;
    if (!email || !email?.trim() || !password || !password?.trim()) {
      throw new Error("Email or Password is missing");
    }

    const options = {
      method: "POST" as IMethodType,
      body: {
        email: email?.trim(),
        password: password?.trim(),
      },
    };

    const response = await this.fetch<{ id: string }>(endpoint, options);
    if (!response.id) {
      throw new Error("Failed to create new User");
    }

    return {
      id: response.id,
    };
  };

  async login(data: IAuthData, endpoint = "auth/login") {
    const { password, email } = data;
    if (!password?.trim() || !email?.trim()) {
      throw new Error("Password or Email is required!");
    }

    const options = {
      method: "POST" as IMethodType,
      body: {
        email,
        password,
      },
    };

    const response = await this.fetch<{ accessToken: string }>(
      endpoint,
      options,
    );

    if (!response?.accessToken) {
      throw new Error("Failed to generate access token");
    }

    return {
      accessToken: response.accessToken,
    };
  };
}

const apiclient = new ApiClient();

export default apiclient;
