/* eslint-disable no-unused-vars */

import { useEffect } from "react"

function useOutsideClick(ref,handler) {

    useEffect(()=>{

        function listener(event){
            if(!ref.current || ref.current.contains(event.target)){
                return 
            }

            handler(event)
        }

        document.addEventListener("mousedown",listener);
        document.addEventListener("touchstart",listener);

        return ()=>{
            document.removeEventListener("mousedown",listener)
            document.removeEventListener("touchcancel",listener)
        }

    },[handler,ref])


}

export default useOutsideClick
