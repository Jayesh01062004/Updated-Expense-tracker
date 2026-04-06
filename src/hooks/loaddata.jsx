import React, { useEffect, useState } from 'react'

export default function loaddata(key) {

  const [data , setData] = useState([]);

  useEffect( () => {
    const storeddata = JSON.parse(localStorage.getItem(key)) ?? [];
    setData(storeddata);
  },[]) 

  return [data ,setData]
  
}
