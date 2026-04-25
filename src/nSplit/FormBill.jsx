import React, { use, useState } from "react";

export default function FormBill({ actFriend, setShowFormSplit ,onAllFriends}) {
  const [billValue, setBillValue] = useState("");
  const [myValue, setMyValue] = useState("");
  const [friendValue, setFriendValue] = useState(``);
  const [activePay, setActivePay] = useState("you");
  const handellBil = (e) => {
    e.preventDefault();
    const balance = activePay === "you" ? friendValue : -myValue;
    console.log(
      actFriend.name,
      billValue,
      myValue,
      friendValue,
      activePay,
      balance,
    );
    onAllFriends(friends => friends.map(friend=>friend.id === actFriend.id ? {...friend,balance : friend.balance + balance}: friend))
    setShowFormSplit(false)
  };
  return (
    <div className="w-[50%] bg-amber-300 !p-6">
      <h1 className="!mb-6">split A Bill with {actFriend.name}</h1>
      <form className="flex flex-col gap-5" onSubmit={handellBil}>
        <div className="flex flex-row gap-5 items-center">
          <label htmlFor="" className="w-[30%]">
            Bill Value
          </label>
          <input
            type="number"
            className="bg-white w-[60%] h-[40px] rounded-[8px]"
            value={billValue}
            onChange={(e) => {
              const val = Number(e.target.value);
              setBillValue(val);
              if (activePay === "you") {
                setFriendValue(val - myValue);
              } else {
                setMyValue(val - friendValue);
              }
            }}
            placeholder="Friend name ..."
          />
        </div>
        <div className="flex flex-row gap-5 items-center">
          <label htmlFor="" className="w-[30%]">
            Your Expense
          </label>
          <input
            type="number"
            disabled={activePay !== "you"}
            value={myValue}
            onChange={(e) => {
              const val = Number(e.target.value);
              setMyValue(val);
              setFriendValue(billValue - val);
            }}
            className="bg-white w-[60%] h-[40px] rounded-[8px]"
            placeholder="Friend name ..."
          />
        </div>
        <div className="flex flex-row gap-5 items-center">
          <label htmlFor="" className="w-[30%]">
            {actFriend.name}'s Expense
          </label>
          <input
            type="number"
            disabled={activePay === "you"}
            value={friendValue}
            onChange={(e) => {
              const val = Number(e.target.value);
              setFriendValue(val);
              setMyValue(billValue - val);
            }}
            className="bg-white w-[60%] h-[40px] rounded-[8px]"
            placeholder="Friend name ..."
          />
        </div>
        <div className="flex flex-row gap-5 items-center">
          <label htmlFor="" className="w-[30%]">
            who is paying the bill
          </label>
          <select
            className="bg-white w-[60%] h-[40px] rounded-[8px] "
            value={activePay}
            onChange={(e) => {
              const value = e.target.value;
              setActivePay(value);
              if (value === "you") {
                setMyValue(0);
                setFriendValue(billValue);
              } else {
                setFriendValue(0);
                setMyValue(billValue);
              }
            }}
          >
            <option value="you">you</option>
            <option value="friend">friend</option>
          </select>
        </div>
        <button className="bg-blue-500 w-fit !px-6 !py-2 rounded-2xl">
          split Bill
        </button>
      </form>
    </div>
  );
}
