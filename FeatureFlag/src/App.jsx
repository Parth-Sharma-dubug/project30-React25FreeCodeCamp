import FeatureFlags from "./components"
import FeatureFlagGlobalState from "./components/context"


function App() {
  
  return (
    <>
      <FeatureFlagGlobalState>
      <FeatureFlags/>
      </FeatureFlagGlobalState>
    </>
  )
}

export default App
