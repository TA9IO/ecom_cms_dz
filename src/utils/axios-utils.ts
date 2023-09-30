import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// Define a type for the request options
interface RequestOptions extends AxiosRequestConfig {
  // You can add more specific types for your request options here
}

// Define a type for the response data (modify it as per your API response structure)
interface ResponseData {
  // Define your response data structure here
}

// Create an Axios instance with a base URL
const client = axios.create({ baseURL: 'http://localhost/4000' });

// Export a function for making HTTP requests
export const request = async (options: RequestOptions): Promise<AxiosResponse<ResponseData>> => {
  // Set the Authorization header here if needed
  client.defaults.headers.common.Authorization = `Bearer`;

  try {
    const response = await client(options);
    // You can perform any additional data processing here if needed
    return response.data;
  } catch (error) {
    // Handle errors and throw them or return as needed
    throw error as AxiosError;
  }
};
