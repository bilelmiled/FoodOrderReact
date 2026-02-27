import { useCallback, useEffect, useState } from "react";

async function sendHttpRequest(url, config) {
  const response = await fetch(url, config);

  
  if (!response.ok) {
      throw new Error(resData.message || "something wrong");
    }
    const resData = await response.json();

  return resData;
}

export default function useHttp(url, config,initialData) {
  const [errorState, setErrorState] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(initialData);

  function clearData(){
    setData(initialData);
  }

  const sendRequest = useCallback(
    async function sendRequest(data) {

      setIsLoading(true);
      try {
        const resData = await sendHttpRequest(url, {...config,body : data});
        setData(resData)
      } catch (error) {
        setErrorState(error.message || "somthing wronggg");
      }
      setIsLoading(false);
    },
    [url, config],
  );
  useEffect(() => {
    if (config && (config.method === "GET" || !config.method) || !config) {
      sendRequest();
    }
  }, [sendRequest,config]);

  return {
    data,
    isLoading,
    errorState,
    sendRequest,
    clearData,
  };
}
