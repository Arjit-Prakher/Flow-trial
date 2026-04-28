import { ReactFlowProvider } from "@xyflow/react";
import Home from './pages/Home'

const App = () => {
  return (
    <ReactFlowProvider>

      <Home />
    </ReactFlowProvider>


  )
}

export default App