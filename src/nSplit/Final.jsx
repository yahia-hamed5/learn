import React, { useState } from "react";
import FriendsList from "./FriendsList";
import FormAddFriends from "./FormAddFriends";
import FormBill from "./FormBill";

export default function Final() {
  const initialFriends = [
    {
      id: 118836,
      name: "Clark",
      image: "https://i.pravatar.cc/48?u=118836",
      balance: -7,
    },
    {
      id: 933372,
      name: "Sarah",
      image: "https://i.pravatar.cc/48?u=933372",
      balance: 20,
    },
    {
      id: 499476,
      name: "Anthony",
      image: "https://i.pravatar.cc/48?u=499476",
      balance: 0,
    },
  ];
  const [allFriends,setAllFriends]=useState(initialFriends)
  const [showFormAdd, setShowFormAdd] = useState(true);
  const [showFormSplit, setShowFormSplit] = useState(false);
  const [activeFriend,setActiveFriend]=useState('')
  const [selectedFriend,setSelectedFriend]=useState(null)
  const handelShowBillForm = (opj=[])=>{
    setShowFormSplit(true)
    setActiveFriend(opj)
    setSelectedFriend(opj.id)
    console.log(opj)
  }
  const handelAddFriend = (friend)=> {
    setAllFriends(friends=>[...friends , friend])
  }
  return (
    <div className="app">
      <div className="sidebar !ml-12 !mt-12 gap-12 flex flex-row">
        <div className="w-[50%] ">
          <div className=" w-[100%] !p-6 rounded-2xl">
            <FriendsList lists={allFriends} onShowSplit={handelShowBillForm} selectedFriend={selectedFriend} />
          </div>
          <div> 
            {showFormAdd && (
              <div className=" w-[100%] !p-6 rounded-2xl bg-blue-300">
                <FormAddFriends onAddFriend={handelAddFriend} />
              </div>
            )}

            <div className="flex flex-row justify-center  gap-5 items-center !mt-8  w-[100%]">
              <button
                type="text"
                className="bg-amber-500 !mr-8 w-[100px] h-[40px] rounded-[8px] outline-0"
                onClick={() => {
                  setShowFormAdd((e) => !e);
                }}
              >
                {showFormAdd ? "close" : "Add Friend"}
              </button>
            </div>
          </div>
        </div>
        {showFormSplit && (
          <div className="w-[50%]">
            <FormBill actFriend={activeFriend} setShowFormSplit={setShowFormSplit} onAllFriends={setAllFriends} />
          </div>
        )}
      </div>
    </div>
  );
}
