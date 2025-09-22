import  { useEffect, useState } from 'react'

function useLocalStorage(key, defaultValue) {
    const [value, setValue] = useState(() => {
        let currentValue;

        try {
            currentValue = JSON.parse(localStorage.getItem(key) || String(defaultValue))
        } catch (error) {
            console.log(error);
            // eslint-disable-next-line no-unused-vars
            currentValue = defaultValue
        }
    })

useEffect(()=>{
    localStorage.setItem(key,JSON.stringify(value));
},[key,value])

    return [value,setValue];
}

export default useLocalStorage
