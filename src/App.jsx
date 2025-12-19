import React, { useState } from 'react'


const App = () => {
  const [title,setTitel]=useState('')

  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])
   const submitHandeler = (e)=> {
    e.preventDefault();
    const copyTask=[...task];
    copyTask.push({title,details})
    setTask(copyTask)
    console.log(copyTask);
    
    setTitel("")
    setDetails("")
  }
  const deleteNote=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
    
  return (
    <div className='bg-black h-screen text-white lg:flex'>
      <form onSubmit={(e)=>{
        submitHandeler(e)
      }}
      className='flex  items-start flex-col  gap-4 p-10 lg:w-1/2' >
        <h1 className='font-bold text-3xl'>Add Notes</h1>


        {/* Heading of notes */}


          <input type="text" placeholder='Enter Note Heading'
          value={title}
          onChange={(e)=>{
            setTitel(e.target.value)
        }}
         className=' px-5 py-2 border-2 rounded outline-none w-full '/>


         {/* Discription of notes */}


        <textarea type="text" 
        placeholder='Discription'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        className=' px-5 py-2 border-2 rounded h-20 w-full ' />
        <button 
        className='bg-white text-black px-5 py-2 border-2 outline-none rounded w-full active:scale-95 '
        >Add Note</button>
        </form>

        {/* Notes */}


        <div className=' p-10 bg-gray-900 lg:w-1/2 gap-5  lg:border-l-2 h-full'>
          <h1 className='font-bold text-3xl'>Recent Notes</h1>
          <div className='flex gap-5 flex-wrap mt-5 h-full overflow-auto'>
            {task.map(function(elem,idx){
              return <div key={idx} className= 'bg-cover h-50 w-40 rounded-2xl flex flex-col justify-between bg-[url("https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png")] text-black p-5'>
                <div><h3 className='text-xl font-bold leading-tight '>{elem.title} </h3>
                <p className='mt-4 leading-tight text-gray-600'>{elem.details} </p></div>
                <button 
              onClick={()=>{
                deleteNote(idx)
              }
                }
                className=' bg-red-500 rounded font-bold cursor-pointer active:scale-90 py-0.5'>Delete</button>
              </div>

            })

            }
          </div>

        </div>
    </div>
  )
}

export default App