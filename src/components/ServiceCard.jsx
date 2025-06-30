import React from 'react'
import { Link } from 'react-router-dom'

const ServiceCard = (props) => {
  return (
    <div>
        <div className='bg-pink-400 rounded-sm text-white p-2 m-2'>
        <Link to ={`/service/${props.id}`}>{props.title} </Link> </div>
        
    </div>
    
  )
  
}


export default ServiceCard