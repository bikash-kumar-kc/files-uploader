"use client";
import Cookies from "js-cookie";

type IMethodType = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
type IFetchOptions = {
  method?: IMethodType;
  body?: any;
  headers?: Record<string, string>;
  credentials?: RequestCredentials;
};

interface IAuthData {
  email: string;
  password: string;
  name?: string;
}

interface IUserType {
  id: string;
  email: string;
  name: string;
}

interface IImageKitType {
  token: string;
  expire: string;
  signature: string;
  publicKey: string;
}

interface IVideoUploadType {
  userId: string;
  url: string;
  thumbnail: string;
  title: string;
  description: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

class ApiClient {
  private async fetch<T>(endpoint: string, options: IFetchOptions): Promise<T> {
    const {
      method = "GET",
      body = {},
      headers = {},
      credentials = "include",
    } = options;
    const defaultHeaders = {
      "Content-Type": "application/json",
      ...headers,
    };

    console.log(defaultHeaders);

    if (!BASE_URL || !BASE_URL?.trim()) {
      throw new Error("Failed to read base url !");
    }

    const optionFinal = {
      method: method,
      credentials: credentials,
      headers: {
        ...defaultHeaders,
      },
    };

    if (method !== "GET") {
      optionFinal.body = body ? JSON.stringify(body) : undefined;
    }

    const response = await fetch(`${BASE_URL}/${endpoint}`, { ...optionFinal });
    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();
    return data;
  }

  async register(data: IAuthData, endpoint = "auths/register") {
    const { email, password, name } = data;
    if (!email || !email?.trim() || !password || !password?.trim()) {
      throw new Error("Email or Password is missing");
    }

    const options = {
      method: "POST" as IMethodType,
      body: {
        email: email?.trim(),
        password: password?.trim(),
        name: name,
      },
    };

    const response = await this.fetch<{ id: string }>(endpoint, options);
    if (!response.id) {
      throw new Error("Failed to create new User");
    }

    return {
      id: response.id,
    };
  }

  async login(data: IAuthData, endpoint = "auths/signin") {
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
    await this.fetch<{
      accessToken: string;
      id: string;
      email: string;
      name?: string;
    }>(endpoint, options);

    // return {
    //   id: response.id,
    //   email: response.email,
    //   name: response?.name,
    //   accessToken: response.accessToken,
    // };
  }

  async getCurrentUser(endpoint = "users/user") {
    const accessToken = Cookies.get("accessToken");
    console.log("here...........");
    if (!accessToken) {
      throw new Error("Failed to AccessToken");
    }

    const options = {
      method: "GET" as IMethodType,
      headers: {
        authorization: `Bearer ${accessToken?.trim()}`,
      },
    };
    const response = await this.fetch<IUserType>(endpoint, options);
    console.log(response);
    if (!response) {
      throw new Error("Failed to get Current User");
    }

    return {
      id: response.id,
      email: response.email,
      name: response.name,
    };
  }

  async generateAuthParams(endpoint = "videoes/imagekitAuths") {
    try {
      const accessToken = Cookies.get("accessToken");
      const options = {
        method: "GET" as IMethodType,
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
      };
      const response = await this.fetch<IImageKitType>(endpoint, options);
      if (!response.token) {
        throw new Error("Failed to get Token");
      }

      return {
        ...response,
      };
    } catch (error) {
      throw error;
    }
  }

  async getTokens(endpoint = "auths/refresh") {
    const options = {
      method: "GET" as IMethodType,
      credentials: "include" as RequestCredentials,
    };
    const response = await this.fetch<Omit<IUserType, "name">>(
      endpoint,
      options,
    );
    return response;
  }

  async uploadVideo(data: IVideoUploadType, endpoint = "videoes") {
    const accessToken = Cookies.get("accessToken");
    const options = {
      method: "POST" as IMethodType,
      body: {
        userId: data.userId,
        title: data.title,
        description: data.description,
        videoLink: data.url,
        thumbnail: data.thumbnail ?? "thumbnail",
        type: "video",
      },
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
      Credential: "include" as RequestCredentials,
    };
    await this.fetch(endpoint as string, options);
  }

  async getVideoes(endpoint = "videoes") {
    const options = {
      method: "GET" as IMethodType,
    };

    const response = await this.fetch<
      { id: string; url: string; title: string; description: string }[]
    >(endpoint, options);

    return response;
  }
}

const apiclient = new ApiClient();

export default apiclient;
