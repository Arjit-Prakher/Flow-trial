import { Handle, Position, useReactFlow } from "@xyflow/react";
import { useEffect, useState } from "react";
import { generateFlowTitle } from "../../utils/llm";


const InitialNode = ({ id, data }) => {

    const { setNodes } = useReactFlow();
    const [message, setMessage] = useState(data?.message || '');
    const [response, setResponse] = useState(data?.response || '');
    const [loading, setLoading] = useState(false);

    const onChange = (event) => setMessage(event.target.value);

    const onSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            const aiReply = await generateResponse(message); // No history needed for first node
            setResponse(aiReply);

            // 4. SAVE TO GRAPH so children can crawl this node
            setNodes((nds) =>
                nds.map((node) =>
                    node.id === id
                        ? { ...node, data: { ...node.data, message, response: aiReply } }
                        : node
                )
            );
        } catch (err) {
            setResponse("Error starting flow.");
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className='initial-node bg-[#151a28] px-5 py-4 rounded-2xl w-150 border-4 border-sky-400 text-white'>
            <Handle type="source" position={Position.Bottom} id="source-bottom" />

            <div className='greetings mt-4'>
                <h1 className='text-5xl bg-linear-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent font-extrabold'>Welcome, User</h1>
                <h3 className="text-xl">What should we dive into today!</h3>
            </div>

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
                <p className="border px-4 py-2 rounded-2xl">{response || "Responses will appear here..."}</p>
            </div>


        </div>
    )
}

export default InitialNode