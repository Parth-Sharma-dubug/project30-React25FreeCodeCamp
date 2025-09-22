/* eslint-disable no-unused-vars */
import React from 'react'
import useFetch from '.'

function UseFetchHookTest() {

    const {data,error,pending}=useFetch(
        "https://dummyjson.com/products",
        {}
    );

  return (
    <div>
      <h1>Use Fetch Hook</h1>

      {
        pending?<h3>pending | please wait</h3>:null
      }
      {
        data && data.products && data.products.length ?
        data.products.map(productItem=><p key={productItem.key}>productItem.title</p>):null
      }
    </div>
  )
}

export default UseFetchHookTest
