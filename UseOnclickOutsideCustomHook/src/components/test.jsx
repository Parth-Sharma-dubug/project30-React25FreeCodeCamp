/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import React from 'react'
import { useRef,useState } from 'react'
import useOutsideClick from '.';

function UseOnclickOutsideTest() {
    const ref=useRef();
    useOutsideClick(ref,()=>setShowContent(false))
    const [showContent,setShowContent]=useState(false)

  return (
    <div>
      {
      showContent?(<div ref={ref}>
        <h1>this is random content</h1>
        <p>please click outside of this to close this. It won't close if you click inside of this content</p>
        </div>):(<button onClick={()=>setShowContent(true)}>Show Content</button>)
      }
    </div>
  )
}

export default UseOnclickOutsideTest
