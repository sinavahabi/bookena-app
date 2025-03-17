import { useState, useEffect } from "react";
import axiosInstance from '../api/axios';
import { isAxiosError } from 'axios';

export function useFetch({ url, method = "GET", headers = {}, params = {}, sendRequest = true }) {
  const [data, setData] = useState({ responseStatus: 0, data: {}, message: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [trigger, setTrigger] = useState(0);

  const refetch = () => {
    setTrigger(prev => prev + 1);
  };

  useEffect(() => {
    const fetchData = async (url) => {
      let response = null;
      try {
        setLoading(true);
        switch (method) {
          case "POST":
            if (params instanceof FormData) {
              response = await axiosInstance.post(url, params, {
                headers: {
                  ...headers,
                  "Content-Type": "multipart/form-data"
                }
              });
            } else {
              response = await axiosInstance.post(url, {
                ...params
              }, {
                headers: {
                  ...headers
                }
              });
            }
            break;
          case "PUT":
            if (params instanceof FormData) {
              response = await axiosInstance.put(url, params, {
                headers: {
                  ...headers,
                  "Content-Type": "multipart/form-data"
                }
              });
            } else {
              response = await axiosInstance.put(url, {
                ...params
              }, {
                headers: {
                  ...headers
                }
              });
            }
            break;
          case "DELETE":
            console.log('DELETE method called');
            // handle DELETE request if needed
            break;
          default:
            response = await axiosInstance.get(url, { params, headers });
            break;
        }

        if (response) {
          if (response.status >= 200 && response.status < 300) {
            setData({
              responseStatus: response.status,
              data: response.data,
              message: 'Request was successful'
            });
          } else {
            setError(new Error(`Error: ${response.status} - ${response.statusText}`));
            setData({
              responseStatus: response.status,
              data: response?.data || {},
              message: `Error: ${response.status} - ${response.statusText}`
            });
          }
        } else {
          // If no response, handle appropriately (like a timeout or connection error)
          setError(new Error("No response from server"));
          setData({
            responseStatus: 0,
            data: {},
            message: "No response from server"
          });
        }
      } catch (error) {
        if (isAxiosError(error)) {
          setError(error);
          setData({
            responseStatus: error.response?.status || 0,
            data: response?.data || {},
            message: error.response.data
          });
        } else if (error instanceof Error) {
          setError(error);
          setData({
            responseStatus: 0,
            data: {},
            message: error.message
          });
        } else {
          setError(new Error("An unknown error occurred"));
          setData({
            responseStatus: 0,
            data: {},
            message: "An unknown error occurred"
          });
        }
      } finally {
        setLoading(false);
      }
    };

    if (sendRequest) fetchData(url);
  }, [url, sendRequest, method, trigger]);

  return { data, loading, error, refetch };
}
