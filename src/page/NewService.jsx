import React, { useEffect, useState } from 'react'

import NewServiceCard from '../components/NewServiceCard';
 const URL = "https://jsonplaceholder.typicode.com/posts";
const NewService = () => {
    const [data ,setData] = useState([]);
    const fetchData = async ()=> {
        try{
            const response = await fetch (URL);
            if (response.ok){
                const serverData = await response.json();
                setData(serverData);
            }
        }
        catch(error){
            console.log("Error", error);

        }
    }
    useEffect(()=>{
        fetchData();
    },[]);
    const title = "NewService";
  return (
    <div>
        {data?.map((item, i)=>
        {
            return<NewServiceCard key ={i} title= {item.title}  id = {item.id} userId = {item.userId} body = {item.body}/>
        })}
    </div>
  )
}

export default NewService