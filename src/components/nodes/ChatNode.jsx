
import { Handle, Position } from "@xyflow/react";
import { useState } from "react";

const ChatNode = () => {

    const [message, setMessage] = useState('');
    const [response, setResponse] = useState('');
    const onChange = (event) => setMessage(event.target.value);

    const onSubmit = (event) => {
        event.preventDefault();
        setResponse(`You said: ${message}`);
    }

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
                <p className="border px-4 py-2 rounded-2xl">{response || "Responses will appear here..."}</p>
            </div>


        </div>
    )
}

export default ChatNode