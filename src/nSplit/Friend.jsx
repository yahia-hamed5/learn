import React from 'react'

export default function Friend({friend,onShowSplit ,selectedFriend}) {
  return (
    <li className={`flex  gap-4 ${friend.id === selectedFriend && 'bg-gray-600 '}`} >
        <img src={friend.image} alt={friend.name} className='rounded-[50%]' />
        <div className='!mr-12  w-[200px]' >
          <h3>{friend.name}</h3>
          {friend.balance < 0 && (<p className='red'>you owe {friend.name}  {Math.abs(friend.balance)}  </p>) }
          {friend.balance > 0 && (<p className='green'> {friend.name} owes you  {Math.abs(friend.balance)}  </p>) }
          {friend.balance ===  0 && (<p className='red'>you and {friend.name}  are even  </p>) }
        </div>
        <button className='!px-4 bg-amber-400 rounded-2xl' onClick={()=>{onShowSplit(friend)}}>select</button>
    </li>
  )
}
