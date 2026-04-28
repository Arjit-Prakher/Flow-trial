
const Sidebar = ({ onNewFlow, history, setNodes, setEdges }) => {
    
    function loadFlow(flow) {
        setNodes(flow.nodes);
        setEdges(flow.edges);
    }
    return (
        <div className='sidebar h-screen w-56 bg-[#0e111b] rounded-r-4xl px-3 py-5 flex flex-col items-center justify-between'>
            <div className='btns text-white font-semibold w-[80%]'>
                <button onClick={onNewFlow} className='cursor-pointer w-full px-4 py-2 rounded-2xl bg-[#9548fd] active:scale-85 transition-all'>New Flow</button>

            </div>
            <div className='history text-white font-bold w-[90%]'>
                <ul>
                    {
                        history.map((flow, index) => (
                            <button
                                key={index}
                                className="cursor-pointer w-full px-4 py-2 rounded-2xl bg-[#6f48fd] active:scale-85 transition-all mt-2"
                                onClick={() => loadFlow(flow)}
                            >Flow {index + 1}</button>

                        ))
                    }

                </ul>
            </div>
            <div className='accounts'>
                <button className='account cursor-pointer w-full text-white font-extrabold'>Ultraviolet</button>
            </div>
        </div>
    )
}

export default Sidebar