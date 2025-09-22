/* eslint-disable react/prop-types */
/* eslint-disable no-empty */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable no-unused-vars */
import { useState } from "react";
import { createContext } from "react";
import featureFlagDataServiceCall from "../data";

export default function FeatureFlagGlobalState({children}){
    
    const [loading,setLoading]=useState(false)
    const [enabledFlags,setEnabledFlags]=useState({})

    async function fetchFeatureFlags(){
        try{
            setLoading(true)
            const response=await featureFlagDataServiceCall();
            setEnabledFlags(response)
            setLoading(false)
        }catch(error){
            setLoading(false)
            throw new Error(error);
        }
    }
    
    return(
        <FeatureFlagContext.Provider value={{loading,enabledFlags}}>
            {children}
        </FeatureFlagContext.Provider>
    )
}