import React, { useRef, useState } from 'react'
import Cart from './component/Cart';

function App() {
  const pic = useRef(null);
  const name = useRef(null)
  const Lname = useRef(null)
  const age = useRef(null)
  const email = useRef(null)
  const [formData, setFormData] = useState(null)
  function handle(item){
    item.preventDefault();
    // <Cart pic={pic} name={name} Lname={Lname} age={age} email={email}></Cart>
    setFormData({
      pic: pic.current.value,
      name: name.current.value,
      Lname: Lname.current.value,
      age: age.current.value,
      email: email.current.value
    })
    
  }
  return (
    <div >
      <form action="" onSubmit={handle} className='flex flex-col justify-center items-center h-full'>
        <input className='h-6 w-40 mt-2 ml-1 text-center' ref={pic} type="url" placeholder='your pic..'/>
        <input className='h-6 w-40 mt-2 ml-1 text-center' ref={name} type="text" placeholder='name...'/>
        <input className='h-6 w-40 mt-2 ml-1 text-center' ref={Lname} type="text" placeholder='Lname...'/>
        <input className='h-6 w-40 mt-2 ml-1 text-center' ref={age} type="text" placeholder='age...'/>
        <input className='h-6 w-40 mt-2 ml-1 text-center' ref={email} type="text" placeholder='email...'/>
        <input className='h-6 w-40 mt-2 ml-1 text-center border-2 mb-4' type="submit"/>
      </form>
     {
      formData&&( <Cart pic={formData.pic} name={formData.name} Lname={formData.Lname} age={formData.age} email={formData.email}></Cart>)
     }
    </div>
  )
}

export default App