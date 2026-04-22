import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Product() {
  const params = useParams()
  const [theProduct,setTheProduct]=useState({})
    const url = `http://localhost:1337/api/products/${params.product_id}?populate=*`
  const getOneProduct = async ()=>{
    try{
      const theProduct = (await axios.get(url)).data.data
      console.log(theProduct)
    }catch(err){
      console.log(err)
    }
  }
  useEffect(()=>{
    getOneProduct()
  },[])
  return (
    <div>Product</div>
  )
}
