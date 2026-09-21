import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { SERV_API } from "../constant_config";

const useGetAxios = (configObj = {}) => {
  // const { url, method } = configObj;
  const [response, setResponse] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const execute = useCallback(
    async (data) => {
      setLoading(true);
      console.log("data ==>", data);
      const config = {
        url: SERV_API + '/emc/suggestion',
        method: 'POST',
        // timeout: 5000,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json; charset=utf-8",
          // "x-access-token": token,
        },
        data: JSON.stringify(data)
      };
      try {
        const res = await axios(config);
        console.log(res);
        setResponse(res);
      } catch (error) {
        console.log(error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    },[configObj]
  );

  return {response, error, loading, execute};
};


export {
  useGetAxios,
};
