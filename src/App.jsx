import React from 'react'
import { useState } from 'react'
const App = () => {

 const [title, setTitle] = useState(" ")
 const [detail, setDetail] = useState("")
 const [tasks, settasks] = useState([ ])
 
 const submithandler = (e)=>{
  e.preventDefault();

  const copyTAsk = [...tasks]
  copyTAsk.push({title,detail})
  // console.log(copyTAsk);
  settasks(copyTAsk)
  // console.log(copyTAsk);
  
  setTitle("")
  setDetail(" ")
 }

 const deletNode = (idx)=>{
  // console.log("note deleted",idx);

  const copyTAsk = [...tasks];
  copyTAsk.splice(idx,1);
  settasks (copyTAsk);
  
 }


  return (
    <div className='lg:h-[100vh] lg:flex w-[100vw] bg-gray-600'>
      <form 
      onSubmit={submithandler}
      className=' flex items-center flex-col '>
        <h1 className='text-5xl p-5 m-5 font-bold bg-pink-200 rounded-md text-black shadow-2xl hover:shadow-8xl transition-all duration-300 '>Add notes</h1>
         {/* now we wiil creatw heading */}
       <input 
       className='p-10 m-10 text-3xl font-bold bg-slate-500 rounded-2xl hover:bg-green-100 transition-all duration-300
       shadow-2xl  transition-all duration-100  hover:shadow-2xl '
        value = {title}
       type="text" placeholder='Enter your heading '
       onChange={(e)=>{
        setTitle(e.target.value);
       e.preventDefault(); 
       }}
       />
        {/* create the 2nd title */}
          <input
           className='p-10 m-10 h-[25vh] font-medium  text-3xl bg-slate-500 rounded-2xl
             hover:bg-green-100 transition-all duration-300
             shadow-2xl hover:shadow-2xl'
          type="text"  placeholder='Enter your text here '
           value = {detail}
                onChange={(e)=>{
           
            e.preventDefault();
            // console.log(e.target.value);
            setDetail(e.target.value);
          
          }}
          />
     
          <button
              className='h-[10vh] w-[40vw] text-3xl md:h-[20vh] md:w-[40vw] lg:w-[10vw] lg:h-[10vh] m-10 text-2xl bg-green-400 font-bold rounded-2xl hover:bg-green-200 transition-all duration-300
       shadow-2xl  transition-all duration-100  hover:shadow-8xl cursor-pointer '
          >Add note </button>

      </form>

      <div className=' lg:flex lg:flex-wrap flex flex-wrap h-screen w-full bg-url[("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPrmZaWXbAsE1ZXQovaQBUR7y52x2-iiBnWA&s")] lg:w-1/2 lg:h-screen lg:w-full lg:rounded-2xl'>
              {/* <h1 className='text-5xl p-10 text-white font-bold '>My notes</h1> */}
       {tasks.map(function(e,idx){
        return (
         <div key={idx} className='bg-gray-800 lg:h-[40vh] lg:w-[20vw] flex-wrap  w-[40vw] h-[35vh] sm:w-2/5  p-5 m-5 rounded-2xl shadow-2xl hover:shadow-8xl transition-all duration-300'>
            <h1 className='text-3xl text-gray-200  font-bold '>{e.title}</h1>
            <p className='text-2xl text-gray-200'>{e.detail}</p>
            <button
              onClick={()=>{
                deletNode(idx);
              }}
            className='w-full mt-[20vh] p-2 rounded-2xl cursor-pointer active:scale-95 text-2xl font-bold bg-green-200'
            >DELEET</button>
          </div>
        )
       })}
           
           </div>


    </div>
  )
}

export default App