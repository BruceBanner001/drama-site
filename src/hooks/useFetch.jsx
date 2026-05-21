import { useState, useEffect } from "react";
import { getSeriesData } from "../services/getSeriesData";

export function useFetch(url) {
  //Storing Fetched Data
  const [data, setData] = useState([]);

  //Storing Boolean for data Fetched or not.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //Stop Fetching if URL is null
    if (!url) return;
    // console.log('Rendered')
    
    async function fetchData() {
      try {
        const res = await getSeriesData(url);
        setData(res);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [url]);

  return { data, loading };
}
