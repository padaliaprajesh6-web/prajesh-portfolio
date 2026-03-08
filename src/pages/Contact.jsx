import { useState } from "react";

function Contact() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I’m PrajeshBot 🤖. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { from: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    setTimeout(() => {
      let reply = "I see! Tell me more.";
      const lower = input.toLowerCase();
      if (lower.includes("email")) reply = "You can reach me at prajesh@example.com";
      else if (lower.includes("location")) reply = "I live in Nikol, Ahmedabad, India.";
      else if (lower.includes("skills")) reply = "I specialize in React, Node.js, MongoDB, and more!";
      else if (lower.includes("projects")) reply = "You can check my projects in the Projects section!";
      setMessages([...newMessages, { from: "bot", text: reply }]);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="contact-container">

      <h1>Contact Me</h1>
      <p>Send me a message or reach out via contact info below:</p>
<div className="contact-details">
  <p><strong>Email:</strong> prajesh@example.com</p>
  <p><strong>Alternate Email:</strong> hello@prajesh.com</p>
  <p><strong>Phone:</strong> +91 98765 43210</p>
  <p><strong>Location:</strong> Nikol, Ahmedabad, Gujarat, India - 382350</p>
  <p><strong>Website:</strong> <a href="http://localhost:3000/" target="_blank" rel="noopener noreferrer">www.prajeshportfolio.com</a></p>
  <p><strong>GitHub:</strong> <a href="https://github.com/" target="_blank" rel="noopener noreferrer">github.com/yourgithub</a></p>
  <p><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer">linkedin.com/in/yourlinkedin</a></p>
  <p><strong>Twitter:</strong> <a href="https://twitter.com/yourtwitter" target="_blank" rel="noopener noreferrer">@yourtwitter</a></p>
  <p><strong>Working Hours:</strong> Mon - Sat, 9:00 AM - 7:00 PM IST</p>
  <p><strong>Open to Collaboration:</strong> Always excited to work on new ideas and projects!</p>
</div>

      {/* Map */}
      <div className="map-container">
        <iframe
          title="My Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.123456!2d72.56789!3d23.0456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e123456789abc%3A0x123456789abcdef!2sNikol%2C%20Ahmedabad%2C%20India!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Chat */}
      <div className="chat-container">
        <div className="chat-box">
          {messages.map((m, i) => (
            <div key={i} className={`chat-message ${m.from}`}>
              {m.text}
            </div>
          ))}
        </div>
        <div className="chat-input">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>

      <style>{`
        .contact-container {
          max-width: 900px;
          margin: 50px auto;
          padding: 20px;
          text-align: center;
          font-family: 'Segoe UI', sans-serif;
        }

        .contact-container h1 {
          font-size: 36px;
          color: #00d8ff;
          margin-bottom: 15px;
        }

        .contact-container p {
          font-size: 16px;
          color: #555;
          margin-bottom: 10px;
        }

        .contact-details p {
          margin: 8px 0;
          font-weight: 500;
        }

        .map-container {
          margin: 30px 0;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 25px rgba(0, 216, 255, 0.2);
        }

        .chat-container {
          margin-top: 20px;
          border-radius: 10px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background: #111;
          box-shadow: 0 10px 30px rgba(0, 216, 255, 0.2);
        }

        .chat-box {
          max-height: 350px;
          overflow-y: auto;
          padding: 15px;
          display: flex;
          flex-direction: column;
        }

        .chat-message {
          margin: 8px 0;
          padding: 10px 12px;
          border-radius: 8px;
          max-width: 75%;
          word-wrap: break-word;
        }

        .chat-message.user {
          background: #00d8ff;
          color: #111;
          align-self: flex-end;
        }

        .chat-message.bot {
          background: #222;
          color: #fff;
          align-self: flex-start;
        }

        .chat-input {
          display: flex;
          gap: 10px;
          padding: 10px;
          background: #1a1a1a;
        }

        .chat-input input {
          flex: 1;
          padding: 12px;
          border-radius: 6px;
          border: 1px solid #555;
          background: #111;
          color: #fff;
          font-size: 14px;
        }

        .chat-input input:focus {
          outline: none;
          border-color: #00d8ff;
        }

        .chat-input button {
          padding: 12px 18px;
          border: none;
          border-radius: 6px;
          background: #00d8ff;
          color: #111;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .chat-input button:hover {
          background: #0097a7;
        }

        /* Scrollbar */
        .chat-box::-webkit-scrollbar {
          width: 6px;
        }
        .chat-box::-webkit-scrollbar-thumb {
          background: #00d8ff;
          border-radius: 3px;
        }

        @media(max-width:768px) {
          .contact-container h1 { font-size: 28px; }
          .chat-input input { font-size: 13px; }
        }
      `}</style>
    </div>
  );
}

export default Contact;