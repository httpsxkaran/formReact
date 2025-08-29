import React from 'react'

function Cart2({value}) {
    return (
    <div className='h-full flex justify-center items-center'>
    <div className='w-64 border-2 flex flex-col justify-center items-center shadow-gray-400 shadow-lg hover:shadow-2xl hover:shadow-gray-600 transition transform hover:scale-110 duration-300'>
        <div className='w-1/2 bg-blue-800 aspect-square rounded-full overflow-hidden'> <img className='object-cover h-full overflow-hidden object-top' src={value.pic} alt="" /></div>
        <h1>Name: {value.name}</h1>
        <h1>E-mail: {value.email}</h1>
        {/* <h1>{value.password}</h1> */}
    </div>
    </div>
  )
}

export default Cart2