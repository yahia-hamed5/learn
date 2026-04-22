// import axios from 'axios'
// import React, { useState } from 'react'
// import { useEffect } from 'react'
// import { data, useNavigate } from 'react-router-dom'
// import ProductCard from './ProductCard'

// export default function Home() {
//     const [products,setProducts]=useState([])
//     const url = 'http://localhost:1337/api/products?populate=*'
//     const showOne = useNavigate()
//     const getProducts = async ()=>{
//         try{
//             const data =(await axios.get(url)).data.data
//             setProducts(data)
//         }
//         catch(err){
//             setProducts([])
//         }     
//     }
//     useEffect(()=>{
//         getProducts()
//     },[])
//   return (   
//     <div>
//         <div className="allData">
//             <h1>All products</h1>
//             <div className='flex gap-3 justify-center items-center'>
//                 {products.map((el)=>{
//                     return <ProductCard showOne={()=>{showOne(`products/product/${el.documentId}`)}} key={el.documentId} id={el.documentId} image={`http://localhost:1337${el.image.url}`} name={el.name} price = {el.price}   />
//                 })}
//             </div>      
//         </div>
//         <div className="AllCategorie">
//             <h1>All products</h1>

//         </div>
//     </div>
//   )
// }

import React from 'react'

export default function Home() {
  return (
    <div>Home</div>
  )
}

