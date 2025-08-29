import React, { useRef, useState } from 'react'
import Cart2 from './Cart2'

function Form() {
    const name = useRef(null)
    const email = useRef(null)
    const password = useRef(null)
    // const  = useRef(null)
    const [value, setValue] = useState({name:"" , email:"", password:"", pic:""})
    console.log(value)
    const [data, setData] = useState(false)
    function handle1(item){
      item.preventDefault();
      setData(!data);
    }
  return (
    <div className='flex flex-col gap-4  bg-gray-800 justify-center items-center h-screen '>
     <div className='h-auto w-48 bg-blend-color mt-3 border-2 flex flex-col bg-black items-center rounded-xl shadow-gray-400 shadow-lg hover:shadow-gray-600 hover:shadow-xl transform hover:scale-y-105 duration-300'>
          <form action="" onSubmit={handle1} className='flex flex-col justify-center items-center space-y-2'>
           <input onChange={(event)=>setValue({...value,pic:event.target.value})} type="url" placeholder='pic link' className=' text-white w-24 h-6 border-2 mt-4 rounded-lg hover:bg-gray-800 '  />
           <input onChange={(event)=>setValue({...value,name:event.target.value})} type="text" placeholder='username..' className=' text-white w-24 h-6 border-2 mt-3 rounded-lg hover:bg-gray-800 ' />
           <input onChange={(event)=>setValue({...value,email:event.target.value})} type="email" placeholder='email..' className='w-24 h-6 text-white  border-2 mt-2 rounded-lg hover:bg-gray-800'/>
           <input onChange={(event)=>setValue({...value,password:event.target.value})} type="password"  placeholder='password' className='w-24 h-6 text-white  border-2 mt-2 rounded-lg hover:bg-gray-800'/>
           <input type="submit" className='border-2 w-24 h-6 rounded-lg mt-2 text-white  bg-red-800 hover:bg-red-900 text-center mb-4' />
          </form>     
      </div>
      {data&&value.name&&value.email&&value.password? <Cart2 value={value}></Cart2>:null} 
    </div>
  )
}

export default Form