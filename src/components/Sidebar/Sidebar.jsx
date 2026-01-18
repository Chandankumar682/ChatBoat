import React, { useContext, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaPlus, FaRegMessage } from "react-icons/fa6";
import { dataContext } from "../../context/UserContext";
import "./Sidebar.css";

function Sidebar() {
  const [extend, setExtend] = useState(false);
  const { history, newChat, loadHistory } = useContext(dataContext);

  return (
    <>
      <div className="sidebar">
      <GiHamburgerMenu id="ham" onClick={() => setExtend(!extend)} />
      <div className="newchat" onClick={newChat}>
        <FaPlus />
        {extend && <p>New Chat</p>}
      </div>

      {history.map((chat, index) => (
        <div
          key={index}
          className="recent"
          onClick={() => loadHistory(chat, index)}
        >
          <FaRegMessage />
          {extend && <p>{chat.title}</p>}
        </div>
      ))}
    </div>
    </>
  );
}

export default Sidebar;
