
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
        const [message, setMessage] = useState('');
        const [messages, setMessages] = useState(() => {
                  try {
                      return JSON.parse(localStorage.getItem('chatwave')) || [];
                        } catch {
                            return [];
                              }
                              });

                              useEffect(() => {
                                localStorage.setItem('chatwave', JSON.stringify(messages));
                                }, [messages]);
        

        const sendMessage = () => {
                if (!message.trim()) return;

                setMessages([
                        ...messages,
                        {
                                text: message,
                                time: new Date().toLocaleTimeString()
                        }
                ]);

                setMessage('');
        };

        return (
                <div className="chat-container">
                        <header className="chat-header">
                                <h2>💬 ChatWave</h2>
                                <span>● Online</span>
                        </header>

                        <main className="chat-body">
                                {messages.length === 0 ? (
                                        <h3>Welcome to ChatWave!</h3>
                                ) : (
                                        messages.map((msg, index) => (
                                                <div className="message" key={index}>
                                                        {msg.text}
                                                        <small>{msg.time}</small>
                                                </div>
                                        ))
                                )}
                        </main>

                        <footer className="chat-footer">
                                <input
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        onKeyDown={(e) => {
                                                if (e.key === 'Enter') sendMessage();
                                        }}
                                        placeholder="Type a message..."
                                />
                                <button onClick={sendMessage}>Send</button>
                        </footer>
                </div>
        );
}

export default App;
