
const Sidebar = ({ onNewFlow, history, setHistory, setNodes, setEdges, setActiveFlowId }) => {

    function loadFlow(flow) {
        setNodes(flow.nodes);
        setEdges(flow.edges);
        setActiveFlowId(flow.id);
    }
    function deleteFlow(flowIdToDelete) {
        if(confirm("Are you sure want to delete this flow:")) {
            setHistory(prev => prev.filter(flow => flow.id !== flowIdToDelete))
            onNewFlow();
        }
    }
    return (
        <div className='sidebar h-screen w-60 bg-[#0e111b] rounded-r-4xl px-3 py-5 flex flex-col items-center justify-between'>
            <div className='btns text-white font-semibold w-[80%]'>
                <button onClick={onNewFlow} className='cursor-pointer w-full px-4 py-2 rounded-2xl bg-[#9548fd] active:scale-85 transition-all'>New Flow</button>

            </div>
            <div className='history text-white font-bold w-full'>
                <ul>
                    {
                        history.map((flow, index) => (
                            <div key={flow.id} className="flex items-center justify-between gap-3 mt-2">
                                <button
                                    // key={flow.id}
                                    className="cursor-pointer w-full px-4 py-2 rounded-2xl bg-[#6f48fd] active:scale-85 transition-all"
                                    onClick={() => loadFlow(flow)}
                                >Flow {index + 1}</button>

                                <button
                                    // key={flow.id}
                                    className="cursor-pointer px-2 py-2 rounded-2xl bg-rose-500 active:scale-85 transition-all"
                                    onClick={() => deleteFlow(flow.id)}
                                >Delete</button>
                            </div>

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