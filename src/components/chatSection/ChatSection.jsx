import React, { useContext } from "react";
import { IoSend } from "react-icons/io5";
import { dataContext } from "../../context/UserContext";
import user from "../../assets/user.png";
import ai from "../../assets/ai.png";
import Darkmode from "../Darkmode/Darkmode";
import "./ChatSection.css";

function ChatSection() {
  const { input, setInput, sent, messages, loading } = useContext(dataContext);

  return (
    <div className="chatsection">

      {/* top section */}
      <div className="topsection">

        {/* new chat welcome message */}
        {messages.length === 0 && (
          <div className="headings">
            <span>Hello Chandan,</span>
            <span>I'm Your Own AI Assistant</span>
            <span>How can I help you?</span>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={msg.role === "user" ? "userbox" : "aibox"}>
            <img src={msg.role === "user" ? user : ai} width="45" />
            <p>{msg.text}</p>
          </div>
        ))}

        {/* loading dot */}
        {loading && (
          <div className="aibox">
            <img src={ai} width="45" />
            <div className="loader">
              <hr />
              <hr />
              <hr />
            </div>
          </div>
        )}
      </div>

      {/* button section */}
      <div className="bottomsection">
        <input value={input} onChange={(e) => setInput(e.target.value)} />
        <button id="sentbtn" onClick={() => sent(input)}>
        <IoSend />
        </button>
        <Darkmode />
      </div>
    </div>
  );
}

export default ChatSection;
