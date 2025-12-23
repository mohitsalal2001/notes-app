import React, { useState } from 'react'

const App = () => {

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTasks = [...task]
    copyTasks.push({ title, note })
    settask(copyTasks)
    console.log(task)

    settitle('')
    setnote('')

    console.log('form submitted')
  }

  const deleteNote=(idx)=>{
    const copyTasks = [...task]
    copyTasks.splice(idx,1) 
    settask(copyTasks)
  }

  const [task, settask] = useState([])
  const [title, settitle] = useState(" ")
  const [note, setnote] = useState(' ')

  return (
    <div className='min-h-screen lg:flex     text-white   bg-cover  bg-linear-to-br from-zinc-900 via-slate-900 to-indigo-950' >

      <form onSubmit={(e) => {  
        submitHandler(e)
      }} className='flex gap-4  lg:w-1/2 flex-col  items-start  p-10 '>
        <h1 className='text-4xl text-yellow-400 font-bold pb-3 '>ADD NOTES</h1>
        <input

          className='border-blue-300 px-5  w-full py-2 outline-none border-2 rounded '
          type="text"
          placeholder='Enter notes Heading'
          value={title}
          onChange={(e) => {
            settitle(e.target.value)
          }}
        />

        <textarea
          className=' border-blue-300 px-5 py-2 w-full outline-none h-30 border-2 rounded '
          type="text" placeholder='Enter Details'
          value={note}
          onChange={(e) => {
            setnote(e.target.value)
          }}
        />

        <button className='bg-green-500 w-full rounded text-black px-4 py-2 hover:bg-blue-500 hover:text-white transition-all hover:scale-101  bg-cover '>ADD NOTE</button>


      </form>

      <div className=' border-l-2 border-t-2 border-r-2    lg:w-1/2  p-10'>
        <h1 className='text-4xl text-yellow-400 font-bold text-center underline-'>YOUR NOTES</h1>
        <div className='flex flex-wrap items-start justify-start  gap-5 mt-5 h-[90%] overflow-auto scrollbar-hide   '>
          {task.map(function (elem, idx) {
            return <div key={idx} className='flex py-2 flex-col justify-between hover:scale-105 transition-all hover:rounded-none items-start relative h-60 w-50  text-black p-4 rounded-xl bg-white bg-linear-to-br from-yellow-100 via-yellow-200 to-yellow-300 shadow-2xl border border-yellow-300/50 backdrop-blur-sm  '>
              <div>

                <h3 className=' font-bold  leading-tight text-xl text-center' >
                  {elem.title}
                </h3>
                <p className='mt-2 text-gray700 leading-tight text-xs'>{elem.note}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='bg-red-500 hover:bg-red-600   ext-white rounded-full px-4 py-2 transition hover:scale-105 active:scale-95'>Delete </button>
            </div>
          })}


        </div>
      </div>
    </div>
  )
}

export default App
