import { useEffect, useRef, useState } from "react";
import "./App.css";
function App() {
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const inputText = useRef(null);
  const [tempMessage, setTempMessage] = useState(null);
  useEffect(() => {
    const ws = new WebSocket("ws://192.168.137.194:8080");
    setSocket(ws);
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setMessages((prev) => [...prev, data]);
      } catch {
        setMessages((prev) => [...prev, { user: "unknown", text: event.data }]);
      }
    };
    return () => ws.close();
  }, []);
  const sendMessage = () => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      const username = tempMessage;
      const message = inputText.current.value;
      if (message.trim() === "") return;
      // Send as JSON string
      socket.send(JSON.stringify({ user: username, text: message }));
      inputText.current.value = "";
    } else {
      console.error("WebSocket is not open. Cannot send message.");
    }
  };
  const setUserName = (name) => {
    setTempMessage(name);
  };
  return (
    <>
      <h1>WebSocket Chat</h1>
      <div>
        {tempMessage !== null && (
          <div
            style={{ height: "80vh", overflowY: "auto", paddingBottom: "60px" }}
          >
            {console.log(tempMessage)}
            {messages.map((msg, index) => {
              const isMe = msg.user === tempMessage;

              return (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: isMe ? "flex-end" : "flex-start",
                    margin: "8px 0",
                  }}
                >
                  <div
                    style={{
                      background: isMe ? "#DCF8C6" : "#FFF",
                      color: "#222",
                      padding: "10px 16px",
                      borderRadius: "18px",
                      maxWidth: "60%",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.07)",
                      textAlign: "left",
                    }}
                  >
                    {!isMe && (
                      <div
                        style={{
                          fontWeight: "bold",
                          fontSize: "12px",
                          marginBottom: "2px",
                        }}
                      >
                        {msg.user}
                      </div>
                    )}
                    {msg.text}
                  </div>
                </div>
              );
            })}
            {}
            <div
              style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                width: "100%",
                background: "#f9f9f9",
                padding: "10px 0",
                borderTop: "1px solid #eee",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <input
                ref={inputText}
                type="text"
                placeholder="message..."
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  width: "60%",
                  marginRight: "10px",
                  fontSize: "16px",
                  outline: "none",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
              />
              <button onClick={sendMessage}>Send</button>
            </div>
          </div>
        )}
        {tempMessage === null && (
          <div>
            <input
              type="text"
              placeholder="Enter your name"
              id="username-input"
              style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                width: "70%",
                marginRight: "10px",
                marginBottom: "20px",
                fontSize: "16px",
                outline: "none",
              }}
            />
            <button
              onClick={() => {
                const input = document.getElementById("username-input");
                if (input && input.value.trim() !== "") {
                  setUserName(input.value.trim());
                }
              }}
            >
              Submit
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
