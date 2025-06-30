import React, { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
const URL = "https://api.durlavparajuli.com.np/api/data/service";
const Service = () => {
  const [data, setData] = useState([]);
  const fetchData = async () => {
    try {
      const response = await fetch(URL);
      if (response.ok) {
        const serverData = await response.json();
        setData(serverData);
      }
    } catch (error) {
      console.log("Error", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      {data?.map((item, i) => {
        return <ServiceCard key={i} title={item.service} id={item._id} />;
      })}
    </div>
  );
};
export default Service;
