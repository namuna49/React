import React, { useEffect, useState } from 'react'
import {useParams} from "react-router-dom"


const URL ="https://api.durlavparajuli.com.np/api/data/service";


const SingleService = () => {
    const {id} = useParams();
    const [data, setData] = useState({});

    useEffect(()=>
        {
            fetchData();
        }, [])
    const fetchData = async() =>{
        try{
            const response = await fetch (`${URL}/${id}`);
            if (response.ok){
                const serverData = await response.json();
                setData(serverData);
            }
        }
        catch(error){
            console.log("Error",error)
        }
        console.log(data)
    }
  return (
    <div>
        <h1>{data?.service}</h1>
        <p>{data?.description}</p>
        <p>{data?.price}</p>
        <p>{data?.provider}</p>
    </div>
  )
}

export default SingleService