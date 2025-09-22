import React from 'react'
import { useContext } from 'react'
import { FeatureFlagsContext } from "./context"

function FeatureFlags() {

    const [loading,enabledFlags]=useContext(FeatureFlagsContext)

    const componentsToRender=[
        {
            key:'showLightAndDarkMode',
            component:<LightDarkMode/>
        }, {
            key:'showTicTacToeBoard',
            component:<TicTacToe/>
        }, {
            key:'showRandomColorGenerator',
            component:<RandomColorGenerator/>
        }, {
            key:'showAccordian',
            component:<Accordian/>
        }, {
            key:'showTreeView',
            component:<TreeView/>
        }
      ]

    function checkEnabledFlags(getCurrentKey){
        return enabledFlags(getCurrentKey)
    }


    if(loading)return <h1>Loading data | Please wait</h1>

  return (
    <div>
      <h1>Feature Flag</h1>
      {
        componentsToRender.map((componentsItem)=>
        checkEnabledFlags(componentsItem.key))?componentsItem.component:null
      }
    </div>
  )
}

export default FeatureFlags
