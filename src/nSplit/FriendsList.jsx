import React from 'react'
import Friend from './Friend'

export default function FriendsList({lists , onShowSplit,selectedFriend}) {
  return (
    <ul className='flex gap-8 flex-col '>{lists.map((el,index)=>(<Friend key={index} selectedFriend={selectedFriend} onShowSplit={onShowSplit} friend={el}/>))}</ul>
  )
}
