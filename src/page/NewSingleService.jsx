import React, { useEffect, useState } from 'react'
import {useParams} from "react-router-dom"


const URL ="https://jsonplaceholder.typicode.com/posts";


const NewSingleService = () => {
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
        <h1>{data?.userId}</h1>
        <p>{data?.id}</p>
        <p>{data?.title}</p>
        <p>{data?.body}</p>
    </div>
  )
}

export default NewSingleService