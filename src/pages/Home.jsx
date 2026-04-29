import InitialNode from '../components/nodes/InitialNode'
import Sidebar from '../components/Sidebar'
import FlowCanvas from '../components/FlowCanvas'
import { addEdge, useEdgesState, useNodesState, useReactFlow } from '@xyflow/react'
import ChatNode from '../components/nodes/ChatNode'
import { nanoid } from 'nanoid'
import { useCallback, useEffect, useState } from 'react'
import CustomEdge from '../components/custom-edge/CustomEdge'

const nodeTypes = {
    greetings: InitialNode,
    chat: ChatNode
}
const edgeTypes = {
    'custom-edge': CustomEdge
}


const initialNode = [
    {
        id: 'welcome-node-1',
        type: 'greetings',
        position: { x: 300, y: 100 },
    }
]


const Home = () => {

    const [history, setHistory] = useState([]);
    const [activeFlowId, setActiveFlowId] = useState(null);

    // 1. ADD THIS: Active messages for the current canvas
    const [messages, setMessages] = useState([]);

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNode);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const { screenToFlowPosition } = useReactFlow();


    const onConnect = useCallback(
        (params) => setEdges((edge) => addEdge(params, edge)),
        []
    );

    const onConnectEnd = useCallback(
        (event, connectionState) => {
            if (!connectionState.isValid) {
                const id = nanoid();
                const { clientX, clientY } = 'changedTouches' in event ? event.changedTouches[0] : event;

                const newNode = {
                    id,
                    type: 'chat',
                    position: screenToFlowPosition({ x: clientX, y: clientY }),
                    data: { message: '', response: '' },
                    origin: [0.5, 0.0],
                };

                setNodes((nds) => nds.concat(newNode));

                setEdges((eds) =>
                    eds.concat({
                        id: nanoid(),
                        source: connectionState.fromNode.id,
                        sourceHandle: connectionState.fromHandle.id,
                        target: id,
                        type: 'custom-edge'
                    })
                );
            }
        },
        [screenToFlowPosition]
    )

    function handleNewFlow() {

        const hasChatNode = nodes.some(node => node.type === 'chat');
        if (hasChatNode) {

            // UPDATING HERE:
            if (activeFlowId) {
                setHistory(prev =>
                    prev.map(flow =>
                        flow.id === activeFlowId
                            ? { ...flow, nodes, edges, messages } : flow
                    )
                );
            }
            else {
                const newFlow = { id: nanoid(), nodes, edges, messages, title: "New Flow" };
                setHistory(prev => [...prev, newFlow])
            }
        }
        setNodes([
            {
                id: nanoid().toString(),
                type: 'greetings',
                position: { x: 300, y: 100 },
            }
        ]);
        setEdges([]);
        setMessages([]);
        setActiveFlowId(null);
    }

    return (
        <>
            <div className='sidebar-container absolute z-10'>
                <Sidebar
                    onNewFlow={handleNewFlow}
                    history={history}
                    setHistory={setHistory}
                    setNodes={setNodes}
                    setEdges={setEdges}
                    setActiveFlowId={setActiveFlowId}
                    setMessages={setMessages} // Allow sidebar to load old messages
                />
            </div>
            <div className='canvas-ground h-screen w-screen bg-[#151a28]'>
                <FlowCanvas
                    nodes={nodes}
                    edges={edges}
                    nodeTypes={nodeTypes}
                    edgeTypes={edgeTypes}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onConnectEnd={onConnectEnd}

                    setNodes={setNodes}
                    messages={messages}
                    setMessages={setMessages}
                />

            </div>
        </>
    )
}

export default Home