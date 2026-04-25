import React, { useState } from "react";

export default function FormAddFriends({onAddFriend}) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48?u=499476");
  const handellAddFriends = (e) => {
    e.preventDefault()
    if (!name || !image) return
    const newFrineds = { name, image,balance:0,id:crypto.randomUUID()};
    onAddFriend(newFrineds)
    setImage('')
    setName('')
  };
  return (
    <form className="flex gap-6 flex-col" onSubmit={handellAddFriends}>
      <div className="flex flex-row gap-5 items-center">
        <label htmlFor="" className="w-[30%]">
          🧑‍🤝‍🧑Friend name
        </label>
        <input
          type="text"
          className="bg-white w-[60%] h-[40px] rounded-[8px]"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Friend name ..."
        />
      </div>
      <div className="flex flex-row gap-5 items-center">
        <label htmlFor="" className="w-[30%]">
          🖼️Image url
        </label>
        <input
          type="text"
          className="bg-white w-[60%] h-[40px] rounded-[8px]"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Friend name ..."
        />
      </div>
      <div className="flex flex-row gap-5 items-center">
        <label htmlFor="" className="w-[30%]"></label>
        <button
          type="submit"
          className="bg-white w-[60%] h-[40px] rounded-[8px] outline-0"
        >
          Add
        </button>
      </div>
    </form>
  );
}
