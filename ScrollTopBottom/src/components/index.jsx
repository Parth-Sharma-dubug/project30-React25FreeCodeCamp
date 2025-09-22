/* eslint-disable no-undef */
/* eslint-disable react/jsx-key */
/* eslint-disable no-unused-vars */
import React,{useFetch,useRef} from 'react'

function ScrollToTopAndBottom() {

    const {data,error,pending}=useFetch(
        "https://dummyjson.com/products?limit-100",
        {}
    );

    const bottomRef=useRef(null);

    function handleClickToTheBottom(){
        buttonRef.current.scrollIntoView({behavior : 'smooth'})
    }
    
    function handleClickToTheTop(){
        window.scrollTo({
            top:0,
            left:0,
            behavior:"smooth"
        });
    }

    if(error){
        return <div>
            <h1>some error occured | {error}</h1>
        </div>
    }

    if(pending){
        return <div>
            <h1>Please Wait | Result is Loading.......</h1>
        </div>
    }


  return (
    <div>
      <h1>Scroll to Top and Bottom feature</h1>
      <h3>This is the top section</h3>
      <button onClick={handleClickToTheBottom}>Scroll to Bottom</button>
      <ul style={{listStyle:'none'}}>
        {
            data && data.products && data.products.length ?
            data.products.map(item=><li>{item.title}</li>)
            :null
        }
      </ul>
      <button onClick={handleClickToTheTop}>Scroll to top</button>
      <div ref={bottomRef}></div>
      <h3>This is the bottom of the page</h3>
    </div>
  )
}

export default ScrollToTopAndBottom
