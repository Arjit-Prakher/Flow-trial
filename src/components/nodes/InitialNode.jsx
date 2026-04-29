import { Handle, Position } from "@xyflow/react";
import { useState } from "react";
import { generateFlowTitle } from "../../utils/llm";


const InitialNode = () => {


    const [message, setMessage] = useState('');
    const [response, setResponse] = useState('');

    const onChange = (event) => setMessage(event.target.value);

    const onSubmit = async (event) => {
        event.preventDefault();
        if (!message.trim()) return;

        setResponse("Generating title..."); 
        try {
            const title = await generateFlowTitle(message);
            console.log("Flow title: ", title);
            setResponse(`So we are going to learn about ${title}`);
        } catch (err) {
            setResponse("Error generating title.");
        }
    };


    return (
        <div className='initial-node bg-[#151a28] px-5 py-4 rounded-2xl w-150 border-4 border-sky-400 text-white'>
            {/* <Handle type="source" position={Position.Right} id="source-right" /> */}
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