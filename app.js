
import { GoogleGenAI } from "@google/genai";

/**
 * Robust way to get API Key in browser environment.
 * If process.env is not defined (standard browser), it won't crash.
 */
let apiKey = "";
try {
  apiKey = process.env.API_KEY || "";
} catch (e) {
  // process is not defined, which is expected in some browser environments
}

let ai;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey: apiKey });
}

// AI Chatbot UI Logic
const setupChatbot = () => {
  // Prevent duplicate injection
  if (document.getElementById('chatbot-wrapper')) return;

  const chatbotHTML = `
    <div id="chatbot-wrapper" class="fixed bottom-6 right-6 z-[60] font-sans">
        <div id="chat-window" class="hidden bg-white w-80 sm:w-96 h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 transition-all duration-300 transform translate-y-4 opacity-0">
            <div class="bg-indigo-600 p-5 flex justify-between items-center text-white">
                <div class="flex items-center gap-3">
                    <div class="bg-white/20 p-2 rounded-lg">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"></path></svg>
                    </div>
                    <div>
                        <h3 class="font-bold text-sm">NexGen Strategist</h3>
                        <p class="text-[10px] text-indigo-200">AI-Powered Consulting</p>
                    </div>
                </div>
                <button id="close-chat" class="hover:bg-indigo-500 p-2 rounded-full transition-colors">
                    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
            </div>
            <div id="chat-messages" class="flex-grow overflow-y-auto p-5 space-y-4 bg-slate-50 text-sm">
                <div class="flex justify-start">
                    <div class="max-w-[85%] p-4 rounded-2xl bg-white text-slate-800 border shadow-sm leading-relaxed">
                        Welcome to NexGen. How can I assist with your business transformation today?
                    </div>
                </div>
            </div>
            <div class="p-4 bg-white border-t">
                <div class="relative flex gap-2">
                    <input id="chat-input" type="text" placeholder="Ask about our services..." class="flex-grow px-4 py-3 bg-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all">
                    <button id="send-chat" class="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                    </button>
                </div>
            </div>
        </div>
        <button id="chat-trigger" class="bg-indigo-600 text-white p-4 rounded-full shadow-2xl hover:bg-indigo-700 transition-all hover:scale-110 flex items-center justify-center animate-bounce group">
            <svg class="w-6 h-6 transition-transform group-hover:rotate-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </button>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', chatbotHTML);

  const trigger = document.getElementById('chat-trigger');
  const windowEl = document.getElementById('chat-window');
  const close = document.getElementById('close-chat');
  const send = document.getElementById('send-chat');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');

  const addMessage = (role, text) => {
    const div = document.createElement('div');
    div.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`;
    div.innerHTML = `
      <div class="max-w-[85%] p-4 rounded-2xl ${role === 'user' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-800 border shadow-sm'} leading-relaxed">
        ${text}
      </div>
    `;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  const toggleChat = (show) => {
    if (show) {
      windowEl.classList.remove('hidden');
      setTimeout(() => {
        windowEl.classList.remove('translate-y-4', 'opacity-0');
        windowEl.classList.add('translate-y-0', 'opacity-100');
      }, 10);
      trigger.classList.add('scale-0', 'opacity-0');
    } else {
      windowEl.classList.add('translate-y-4', 'opacity-0');
      windowEl.classList.remove('translate-y-0', 'opacity-100');
      setTimeout(() => {
        windowEl.classList.add('hidden');
        trigger.classList.remove('scale-0', 'opacity-0');
      }, 300);
    }
  };

  const handleSend = async () => {
    const text = input.value.trim();
    if (!text) return;
    
    addMessage('user', text);
    input.value = '';
    
    if (!ai) {
      setTimeout(() => {
        addMessage('assistant', "I'm currently in observation mode. Please reach out via our contact page for a personalized consultation!");
      }, 500);
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: text,
        config: {
          systemInstruction: "You are the AI Digital Strategist for NexGen Solutions. You are elite, professional, and forward-thinking. Keep answers under 3 sentences.",
        }
      });
      addMessage('assistant', response.text);
    } catch (e) {
      console.error(e);
      addMessage('assistant', "I encountered a minor data glitch. Please ask again or contact our support team.");
    }
  };

  trigger.onclick = () => toggleChat(true);
  close.onclick = () => toggleChat(false);
  send.onclick = handleSend;
  input.onkeypress = (e) => { if (e.key === 'Enter') handleSend(); };
};

// Initialize All Page Logic
const initPage = () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Setup Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.onclick = (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle('hidden');
    };
    // Close menu when clicking outside
    document.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
  }

  // Setup Chatbot
  setupChatbot();
};

document.addEventListener('DOMContentLoaded', initPage);
// If already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initPage();
}
