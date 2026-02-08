"use client";

import { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Edit3, LogOut, Sword, Send, Bot, Sparkles, MessageSquare, X } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Slay the Griffin at White Orchard", status: "Open" },
    { id: 2, title: "Collect reward from Baron", status: "Completed" }
  ]);
  const [newTask, setNewTask] = useState("");
  const [editingTask, setEditingTask] = useState<any>(null);
  
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", text: "Greetings, Witcher. Use my services to manage your contracts. Refer to them by their ID." }
  ]);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const bgImage = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjgCvVq4bURdb19W8_Z95IejGElU0Jil1_vVUnSd8XjocS0fZy5dcPiUFez0mh2G_4Wv-4PQqUtfJTRAd5bmmMvXERVTLs_L4yT1JtPOdF2REbM6jf552Zzf69c4B3C9q5YWyYZka7W7Nxm/w919/the-witcher-netflix-geralt-sword-henry-cavill-uhdpaper.com-4K-8.1962-wp.thumbnail.jpg";

  const addTask = (title: string) => {
    if (!title.trim()) return;
    const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    setTasks(prev => [...prev, { id: nextId, title, status: "Open" }]);
    setNewTask("");
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setTasks(tasks.map(t => t.id === editingTask.id ? editingTask : t));
    setEditingTask(null);
  };

  // --- FIXED AI CHAT (No History) ---
  const handleAIChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userPrompt = chatInput;
    setMessages(prev => [...prev, { role: "user", text: userPrompt }]);
    setChatInput(""); 
    setIsTyping(true);

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_CHAT_URL || "http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            prompt: userPrompt
            // History removed to match backend
        }),
      });

      const data = await response.json();
      
      // Update local task list from AI response
      if (data.tasks) setTasks(data.tasks);

      // Display AI response
      if (data.response) {
        setMessages(prev => [...prev, { role: "ai", text: data.response }]);
      }
      
      // If backend sends an error
      if (data.response?.includes("Witcher AI Error")) {
          setMessages(prev => [...prev, { role: "ai", text: "The scrying stone is dim. Make sure your VPN is active, Witcher." }]);
      }

    } catch (error) {
      setMessages(prev => [...prev, { role: "ai", text: "The guild's connection is broken. Check if your backend server is running." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="witcher-dashboard">
      <div className="bg-layer" style={{ backgroundImage: `url(${bgImage})` }}></div>
      <div className="overlay"></div>

      <nav className="board-header">
        <div className="logo"><Sword size={20} /> BOUNTY BOARD</div>
        <Link href="/login" className="exit-btn"><LogOut size={18} /> LEAVE GUILD</Link>
      </nav>

      <main className="board-content">
        <h1 className="main-title">CONTRACTS & MISSIONS</h1>
        
        <form className="contract-form" onSubmit={(e) => { e.preventDefault(); addTask(newTask); }}>
          <input 
            type="text" 
            placeholder="Write a new bounty contract..." 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit"><Plus /> POST BOUNTY</button>
        </form>

        <div className="bounty-grid">
          {tasks.map((task) => (
            <div key={task.id} className="bounty-card">
              <div className="card-top">
                <span className="task-id-badge">ID: {task.id}</span>
                <span className={`status-tag ${task.status.toLowerCase()}`}>{task.status}</span>
                <div className="card-actions">
                  <button onClick={() => setEditingTask(task)} className="edit-btn"><Edit3 size={16} /></button>
                  <button onClick={() => deleteTask(task.id)} className="delete-btn"><Trash2 size={16} /></button>
                </div>
              </div>
              <p className="task-desc">{task.title}</p>
            </div>
          ))}
        </div>
      </main>

      <button className="chat-trigger" onClick={() => setIsChatOpen(!isChatOpen)}>
        {isChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {isChatOpen && (
        <div className="ai-chat-box">
          <div className="chat-header">
            <Bot size={18} /> <span>Witcher AI Assistant</span>
            {isTyping && <Sparkles size={14} className="flicker" />}
          </div>
          
          <div className="chat-display">
            {messages.map((msg, idx) => (
              <div key={idx} className={`msg-bubble ${msg.role}`}>
                <span className="msg-role">{msg.role === 'ai' ? '🐺' : '⚔️'}</span>
                <p>{msg.text}</p>
              </div>
            ))}
            {isTyping && <p className="flicker text-[10px] p-2 text-gold">Gemini is scrying...</p>}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleAIChat} className="chat-input-row">
            <input 
              type="text"
              value={chatInput} 
              onChange={(e) => setChatInput(e.target.value)} 
              placeholder="Command (e.g. Delete task 1)..." 
            />
            <button type="submit"><Send size={16} /></button>
          </form>
        </div>
      )}

      {editingTask && (
        <div className="modal-overlay">
          <div className="edit-modal">
            <h2 className="gold-text">REVISE CONTRACT</h2>
            <form onSubmit={handleUpdate}>
              <div className="input-group">
                <label>MISSION TITLE</label>
                <input 
                  type="text" 
                  value={editingTask.title} 
                  onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>STATUS</label>
                <select 
                  value={editingTask.status} 
                  onChange={(e) => setEditingTask({...editingTask, status: e.target.value})}
                >
                  <option value="Open">OPEN</option>
                  <option value="Pending">PENDING</option>
                  <option value="Completed">COMPLETED</option>
                  <option value="Failed">FAILED</option>
                </select>
              </div>
              <div className="modal-btns">
                <button type="button" onClick={() => setEditingTask(null)} className="cancel-btn">CANCEL</button>
                <button type="submit" className="save-btn">UPDATE BOUNTY</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&display=swap');
        .witcher-dashboard { min-height: 100vh; color: white; font-family: 'Cinzel', serif; position: relative; padding-bottom: 100px; }
        .bg-layer { position: fixed; inset: 0; background-size: cover; background-position: center; filter: brightness(0.5); z-index: -2; }
        .overlay { position: fixed; inset: 0; background: radial-gradient(circle, transparent, black); z-index: -1; }
        .board-header { display: flex; justify-content: space-between; padding: 25px 50px; border-bottom: 1px solid rgba(212, 175, 55, 0.2); }
        .logo { color: #d4af37; font-weight: bold; display: flex; gap: 10px; align-items: center; }
        .exit-btn { color: #888; text-decoration: none; font-size: 0.8rem; display: flex; align-items: center; gap: 8px; }
        .board-content { max-width: 1000px; margin: 0 auto; padding: 40px 20px; text-align: center; }
        .main-title { color: #d4af37; letter-spacing: 6px; font-size: 2.5rem; margin-bottom: 40px; }
        .contract-form { display: flex; gap: 10px; margin-bottom: 50px; background: rgba(0,0,0,0.6); padding: 5px; border: 1px solid #333; }
        .contract-form input { flex: 1; background: transparent; border: none; color: white; padding: 15px; outline: none; }
        .contract-form button { background: #d4af37; color: black; border: none; padding: 0 25px; font-weight: bold; cursor: pointer; font-family: 'Cinzel', serif; }
        .bounty-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
        .bounty-card { background: rgba(20, 20, 20, 0.9); border: 1px solid rgba(212, 175, 55, 0.2); padding: 25px; text-align: left; transition: 0.3s; }
        .card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
        .task-id-badge { font-size: 0.7rem; color: #d4af37; background: rgba(212, 175, 55, 0.1); padding: 2px 8px; border: 1px solid #d4af37; border-radius: 4px; font-weight: bold; }
        .status-tag { font-size: 0.6rem; letter-spacing: 2px; text-transform: uppercase; padding: 4px 8px; border: 1px solid; }
        .status-tag.open { color: #d4af37; border-color: #d4af37; }
        .status-tag.completed { color: #10b981; border-color: #10b981; }
        .card-actions { display: flex; gap: 10px; }
        .edit-btn, .delete-btn { background: transparent; border: none; color: #888; cursor: pointer; transition: 0.2s; }
        .edit-btn:hover { color: #d4af37; }
        .delete-btn:hover { color: #ef4444; }
        .chat-trigger { position: fixed; bottom: 30px; right: 30px; width: 60px; height: 60px; border-radius: 50%; background: #d4af37; color: black; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 2px solid black; box-shadow: 0 0 20px rgba(212, 175, 55, 0.4); z-index: 1001; transition: 0.3s; }
        .chat-trigger:hover { transform: scale(1.1); background: white; }
        .ai-chat-box { position: fixed; bottom: 100px; right: 30px; width: 350px; background: #0a0a0a; border: 1px solid #d4af37; z-index: 1000; box-shadow: 0 0 30px rgba(0,0,0,1); display: flex; flex-direction: column; }
        .chat-header { background: #d4af37; color: black; padding: 12px; font-weight: bold; display: flex; align-items: center; gap: 10px; font-size: 0.85rem; }
        .chat-display { padding: 15px; font-size: 0.8rem; color: #ccc; max-height: 350px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
        .msg-bubble { padding: 10px 14px; border-radius: 6px; display: flex; gap: 10px; align-items: flex-start; max-width: 85%; line-height: 1.4; }
        .msg-bubble.ai { align-self: flex-start; background: rgba(212, 175, 55, 0.15); border-left: 3px solid #d4af37; }
        .msg-bubble.user { align-self: flex-end; background: #222; border-right: 3px solid #888; flex-direction: row-reverse; text-align: right; }
        .chat-input-row { display: flex; border-top: 1px solid #222; background: #111; }
        .chat-input-row input { flex: 1; background: transparent; border: none; padding: 15px; color: white; font-size: 0.8rem; outline: none; }
        .chat-input-row button { background: transparent; border: none; color: #d4af37; padding: 15px; cursor: pointer; }
        .flicker { animation: blink 1s infinite; }
        .text-gold { color: #d4af37; }
        @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); display: flex; align-items: center; justify-content: center; z-index: 1100; }
        .edit-modal { background: #111; border: 2px solid #d4af37; padding: 40px; width: 400px; }
        .gold-text { color: #d4af37; margin-bottom: 25px; }
        .input-group { display: flex; flex-direction: column; text-align: left; gap: 8px; margin-bottom: 20px; }
        .input-group label { font-size: 0.7rem; color: #888; }
        .input-group input, .input-group select { background: #000; border: 1px solid #333; padding: 12px; color: white; }
        .modal-btns { display: flex; gap: 10px; margin-top: 30px; }
        .save-btn { flex: 1; background: #d4af37; color: black; border: none; padding: 12px; font-weight: bold; cursor: pointer; }
        .cancel-btn { flex: 1; background: transparent; color: white; border: 1px solid #444; padding: 12px; cursor: pointer; }
      `}</style>
    </div>
  );
}