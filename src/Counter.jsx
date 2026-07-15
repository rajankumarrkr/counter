import react, { useState } from 'react'

const Counter=()=>{
    const[count,setCount]=useState(0);

    function increment(){
        setCount((prev)=>prev+1);
    }

    function decrement(){
        setCount((prev)=>prev-1);
    }

    function reset(){
        setCount(0);
    }
    return(
        <div className='flex items-center justify-center bg-gray-300 min-h-screen'>
            <div className='bg-white rounded-2xl shadow-lg p-8 text-center w-80'>
                <h1 className='text-3xl font-bold text-gray-800 mb-6'>Counter App</h1>
                <p className='text-2xl font-bold text-gray-500 mb-8'>Count Is:{count}</p>
                <div className='flex justify-center gap-3'>
                    <button onClick={increment} className='bg-green-500 hover:bg-green-600 text-white rounded-lg px-4 py-2'>+</button>
                    <button onClick={decrement} className='bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-4 py-2'>-</button>
                    <button onClick={reset} className='bg-red-500 hover:bg-red-600 text-white rounded-lg px-4 py-2'>Reset</button>
                </div>
            </div>
        </div>
    )
}

export default Counter