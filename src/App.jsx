import { ReactFlowProvider } from "@xyflow/react";
import Home from './pages/Home'
import { ChatProvider } from "./hooks/ChatProvider";

const App = () => {
  return (
    <ReactFlowProvider>
      <ChatProvider>

        <Home />
      </ChatProvider>
    </ReactFlowProvider>


  )
}

export default App