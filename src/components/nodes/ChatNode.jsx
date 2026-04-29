
import { Handle, Position, useReactFlow } from "@xyflow/react";
import { nanoid } from "nanoid";
import { useState } from "react";
import { generateResponse } from "../../utils/llm";


const ChatNode = () => {

    const [message, setMessage] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const onChange = (event) => setMessage(event.target.value);

    const onSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setResponse("Thinking...");

        try {
            const aiReply = await generateResponse(message)
            
            setResponse(aiReply);
        } catch (err) {
            setResponse("Error: could not get response.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='initial-node bg-zinc-800 px-5 py-4 rounded-3xl w-120 border-4 border-pink-700 text-white'>

            <Handle type="target" position={Position.Top} id="target-top" />
            <Handle type="source" position={Position.Left} id="source-left" />
            <Handle type="source" position={Position.Right} id="source-right" />
            <Handle type="source" position={Position.Bottom} id="source-bottom" />


            <div className='user-input-form mt-4'>
                <form onSubmit={onSubmit} className='flex items-center justify-between gap-1'>
                    <input
                        className='border rounded-2xl px-4 py-2 w-full'
                        type="text"
                        placeholder='Describe your message'
                        value={message}
                        onChange={onChange}
                    />
                    <button className='cursor-pointer px-4 py-2 rounded-2xl border bg-linear-to-r from-pink-700 to-blue-700 hover:scale-110 active:scale-90 transition-all'>Go</button>
                </form>
            </div>

            <div className='responses mt-4'>
                <p className="border px-4 py-2 rounded-2xl">{loading ? "Loading..." : response || "Responses will appear here..."}</p>
            </div>


        </div>
    )
}

export default ChatNode


// import { Handle, Position, useReactFlow } from "@xyflow/react";
// import { useState } from "react";
// import { generateChatResponse } from "../../utils/llm";

// const ChatNode = ({ id, data }) => {
//     const [message, setMessage] = useState('');
//     const [response, setResponse] = useState('');
//     const { getNodes, getEdges } = useReactFlow();

//     // The Tree Crawl Logic
//     const getAncestryContext = () => {
//         const nodes = getNodes();
//         const edges = getEdges();
//         const history = [];
//         let currentNodeId = id;

//         while (currentNodeId) {
//             const parentEdge = edges.find(e => e.target === currentNodeId);
//             if (!parentEdge) break;

//             const parentNode = nodes.find(n => n.id === parentEdge.source);
//             if (parentNode && parentNode.data?.message && parentNode.data?.response) {
//                 // Add parent's Q&A to history
//                 history.push({ role: 'model', content: parentNode.data.response });
//                 history.push({ role: 'user', content: parentNode.data.message });
//             }
//             currentNodeId = parentEdge.source;
//         }
//         return history.reverse(); // Make it chronological
//     };

// const onSubmit = async (event) => {
//     event.preventDefault();
//     setResponse("Thinking...");

//     const history = getAncestryContext();
//     const aiResponse = await generateChatResponse(message, history);

//     setResponse(aiResponse);

//     // PERSISTENCE: Save into the node data so children can find it
//     if (!data) data = {}
//     data.message = message;
//     data.response = aiResponse;
// };

//     return (
//         <div className='bg-zinc-800 px-5 py-4 rounded-3xl w-80 border-4 border-pink-700 text-white'>
//             <Handle type="target" position={Position.Top} />

//             <div className='user-input-form mt-2'>
//                 <form onSubmit={onSubmit} className='flex flex-col gap-2'>
//                     <input
//                         className='bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-sm'
//                         placeholder='Ask a follow-up...'
//                         value={message}
//                         onChange={(e) => setMessage(e.target.value)}
//                     />
//                     <button className='bg-pink-700 py-1 rounded-xl text-xs font-bold hover:bg-pink-600 transition-colors'>
//                         Generate
//                     </button>
//                 </form>
//             </div>

//             {response && (
//                 <div className='mt-3 text-xs bg-zinc-900/50 p-2 rounded-lg border border-zinc-700 leading-relaxed'>
//                     {response}
//                 </div>
//             )}

//             <Handle type="source" position={Position.Bottom} />
//         </div>
//     );
// };

// export default ChatNode;