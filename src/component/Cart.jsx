import React from 'react'

function Cart({pic, name, age, email}) {
  return (
    <div className='h-full flex justify-center items-center'>
    <div className='w-44 border-2 flex flex-col justify-center items-center shadow-gray-400 shadow-lg hover:shadow-2xl hover:shadow-gray-600 transition transform hover:scale-110 duration-300'>
        <div className='w-1/2 bg-blue-800 aspect-square rounded-full overflow-hidden'> <img className='object-cover h-full overflow-hidden object-left-top' src={pic} alt="" /></div>
        <h1>{name}</h1>
        <h1>{age}</h1>
        <h1>{email}</h1>
    </div>
    </div>
  )
}

export default Cart