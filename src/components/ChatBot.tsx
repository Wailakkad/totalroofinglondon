import { useState, useRef, useEffect } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  visible: boolean;
}

const QUICK_REPLIES = [
  'Get a Free Quote',
  'Our Services',
  'Contact Us',
  'Emergency Repair',
];

const BOT_RESPONSES: Record<string, string> = {
  'Get a Free Quote':
    'Great! Please call us on 020 8945 3112 or fill our quote form. We offer FREE no-obligation site surveys! 🏠',
  'Our Services':
    'We offer: Slate Roofing, Flat Roofs, GRP Fibreglass, Roof Repairs, Guttering, and more! Which service interests you? 🔨',
  'Contact Us':
    'You can reach us at:\n📞 020 8945 3112\n📧 info@totalroofinglondon.com\n📍 20-22 Wenlock Road London N1 7GU',
  'Emergency Repair':
    'We provide 24/7 Emergency Repair Service! Call us immediately: 020 8945 3112 🚨',
};

let nextId = 1;

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [screen, setScreen] = useState<'welcome' | 'chat'>('welcome');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  /* ── auto-scroll ── */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /* ── intro messages when entering chat screen ── */
  const startChat = () => {
    setScreen('chat');

    const intro = [
      'Hey there! 👋',
      'Welcome to Total Roofing London!',
      'How can I help you today?',
    ];

    intro.forEach((text, i) => {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: nextId++, text, sender: 'bot', visible: true },
        ]);
        if (i === intro.length - 1) {
          setTimeout(() => setShowQuickReplies(true), 400);
        }
      }, (i + 1) * 600);
    });
  };

  /* ── send a message (user typed or quick-reply) ── */
  const send = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: nextId++,
      text: text.trim(),
      sender: 'user',
      visible: true,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setShowQuickReplies(false);

    const reply = BOT_RESPONSES[text.trim()];
    if (reply) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: nextId++, text: reply, sender: 'bot', visible: true },
        ]);
        setTimeout(() => setShowQuickReplies(true), 400);
      }, 800);
    } else {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId++,
            text: "Thanks for your message! Our team will get back to you shortly. For immediate help, call us on 020 8945 3112 📞",
            sender: 'bot',
            visible: true,
          },
        ]);
        setTimeout(() => setShowQuickReplies(true), 400);
      }, 800);
    }
  };

  /* ── handle reset when closing ── */
  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      {/* ═══ inline styles (scoped via unique classnames) ═══ */}
      <style>{`
        /* ── toggle button ── */
        .cb-toggle {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9999;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: none;
          background: #1A1A1A;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 24px rgba(0,0,0,.35);
          transition: transform .25s, background .25s;
        }
        .cb-toggle:hover { background: #C8A96E; transform: scale(1.08); }
        .cb-toggle svg { width: 28px; height: 28px; }

        @keyframes cb-pulse {
          0%,100%{ box-shadow: 0 0 0 0 rgba(200,169,110,.5); }
          50%{ box-shadow: 0 0 0 14px rgba(200,169,110,0); }
        }
        .cb-toggle--pulse { animation: cb-pulse 2.5s infinite; }

        /* ── widget container ── */
        .cb-widget {
          position: fixed;
          bottom: 100px;
          right: 24px;
          z-index: 9999;
          width: 370px;
          height: 520px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 16px 60px rgba(0,0,0,.28);
          display: flex;
          flex-direction: column;
          opacity: 0;
          transform: translateY(30px) scale(.96);
          pointer-events: none;
          transition: opacity .35s ease, transform .35s ease;
        }
        .cb-widget--open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }

        @media (max-width: 480px) {
          .cb-widget {
            width: calc(100vw - 32px);
            right: 16px;
            bottom: 92px;
            height: 70vh;
            max-height: 580px;
          }
          .cb-toggle { bottom: 16px; right: 16px; }
        }

        /* ── welcome screen ── */
        .cb-welcome {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 18px;
          background: linear-gradient(160deg, #e8f0fe 0%, #f0f4ff 100%);
          padding: 40px 28px;
          text-align: center;
          animation: cb-fadeIn .4s ease;
        }
        .cb-welcome__avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: #1A1A1A;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 28px rgba(0,0,0,.15);
        }
        .cb-welcome__avatar svg { width: 60px; height: 60px; color: #C8A96E; }
        .cb-welcome__title {
          font-size: 20px;
          font-weight: 800;
          color: #1A1A1A;
          margin: 0;
        }
        .cb-welcome__msg {
          font-size: 15px;
          color: #555;
          margin: 0;
        }
        .cb-welcome__btn {
          margin-top: 10px;
          background: #fff;
          color: #1A1A1A;
          border: 2px solid #1A1A1A;
          border-radius: 50px;
          padding: 12px 40px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background .25s, color .25s;
        }
        .cb-welcome__btn:hover { background: #1A1A1A; color: #fff; }

        /* ── chat header ── */
        .cb-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 18px;
          background: #1A1A1A;
          color: #fff;
          flex-shrink: 0;
        }
        .cb-header__avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #2c2c2c;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .cb-header__avatar svg { width: 22px; height: 22px; color: #C8A96E; }
        .cb-header__info { flex: 1; }
        .cb-header__title { font-size: 14px; font-weight: 700; line-height: 1.2; }
        .cb-header__sub {
          font-size: 11px;
          color: rgba(255,255,255,.55);
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .cb-header__dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
        }
        .cb-header__close {
          background: none;
          border: none;
          color: rgba(255,255,255,.6);
          cursor: pointer;
          padding: 4px;
          transition: color .2s;
        }
        .cb-header__close:hover { color: #fff; }
        .cb-header__close svg { width: 20px; height: 20px; }

        /* ── messages ── */
        .cb-messages {
          flex: 1;
          overflow-y: auto;
          padding: 18px 16px;
          background: #f7f8fa;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .cb-messages::-webkit-scrollbar { width: 5px; }
        .cb-messages::-webkit-scrollbar-track { background: transparent; }
        .cb-messages::-webkit-scrollbar-thumb { background: #ccc; border-radius: 99px; }

        .cb-msg {
          display: flex;
          gap: 8px;
          align-items: flex-end;
          animation: cb-msgIn .35s ease;
        }
        .cb-msg--user { flex-direction: row-reverse; }

        .cb-msg__avi {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #1A1A1A;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .cb-msg__avi svg { width: 14px; height: 14px; color: #C8A96E; }

        .cb-msg__bubble {
          max-width: 75%;
          padding: 10px 16px;
          border-radius: 16px;
          font-size: 13.5px;
          line-height: 1.5;
          white-space: pre-wrap;
          word-break: break-word;
        }
        .cb-msg--bot .cb-msg__bubble {
          background: #fff;
          color: #1A1A1A;
          border-bottom-left-radius: 4px;
          box-shadow: 0 1px 3px rgba(0,0,0,.06);
        }
        .cb-msg--user .cb-msg__bubble {
          background: #1A1A1A;
          color: #fff;
          border-bottom-right-radius: 4px;
        }

        /* ── quick replies ── */
        .cb-qr {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 4px 16px 14px;
          background: #f7f8fa;
          animation: cb-fadeIn .4s ease;
        }
        .cb-qr button {
          background: #fff;
          color: #1A1A1A;
          border: 1.5px solid #ddd;
          border-radius: 50px;
          padding: 7px 16px;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all .2s;
        }
        .cb-qr button:hover {
          background: #1A1A1A;
          color: #fff;
          border-color: #1A1A1A;
        }

        /* ── input bar ── */
        .cb-input {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 14px;
          background: #eef0f3;
          border-top: 1px solid #e0e3e8;
          flex-shrink: 0;
        }
        .cb-input input {
          flex: 1;
          border: none;
          outline: none;
          background: #fff;
          padding: 10px 16px;
          border-radius: 50px;
          font-size: 13.5px;
          color: #1A1A1A;
          box-shadow: 0 1px 3px rgba(0,0,0,.06);
        }
        .cb-input input::placeholder { color: #999; }
        .cb-input button {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          background: #1A1A1A;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background .2s;
        }
        .cb-input button:hover { background: #C8A96E; }
        .cb-input button svg { width: 18px; height: 18px; }

        /* ── keyframes ── */
        @keyframes cb-fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes cb-msgIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ═══ toggle button ═══ */}
      <button
        className={`cb-toggle ${!isOpen ? 'cb-toggle--pulse' : ''}`}
        onClick={toggleOpen}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          /* X icon */
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          /* chat bubble icon */
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* ═══ widget ═══ */}
      <div className={`cb-widget ${isOpen ? 'cb-widget--open' : ''}`}>
        {screen === 'welcome' ? (
          /* ── WELCOME SCREEN ── */
          <div className="cb-welcome">
            <div className="cb-welcome__avatar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="10" rx="2" />
                <circle cx="12" cy="5" r="4" />
                <circle cx="9" cy="15" r="1" fill="currentColor" />
                <circle cx="15" cy="15" r="1" fill="currentColor" />
                <path d="M9 19h6" />
              </svg>
            </div>
            <h3 className="cb-welcome__title">Total Roofing Assistant</h3>
            <p className="cb-welcome__msg">Hello! 👋 How can we help you today?</p>
            <button className="cb-welcome__btn" onClick={startChat}>
              Get Started
            </button>
          </div>
        ) : (
          /* ── CHAT SCREEN ── */
          <>
            {/* header */}
            <div className="cb-header">
              <div className="cb-header__avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <circle cx="12" cy="5" r="4" />
                  <circle cx="9" cy="15" r="1" fill="currentColor" />
                  <circle cx="15" cy="15" r="1" fill="currentColor" />
                </svg>
              </div>
              <div className="cb-header__info">
                <div className="cb-header__title">Total Roofing Assistant</div>
                <div className="cb-header__sub">
                  <span className="cb-header__dot" />
                  We typically reply instantly
                </div>
              </div>
              <button className="cb-header__close" onClick={toggleOpen}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* messages */}
            <div className="cb-messages">
              {messages.map((m) => (
                <div key={m.id} className={`cb-msg cb-msg--${m.sender}`}>
                  {m.sender === 'bot' && (
                    <div className="cb-msg__avi">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="10" rx="2" />
                        <circle cx="12" cy="5" r="4" />
                        <circle cx="9" cy="15" r="1" fill="currentColor" />
                        <circle cx="15" cy="15" r="1" fill="currentColor" />
                      </svg>
                    </div>
                  )}
                  <div className="cb-msg__bubble">{m.text}</div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* quick replies */}
            {showQuickReplies && (
              <div className="cb-qr">
                {QUICK_REPLIES.map((qr) => (
                  <button key={qr} onClick={() => send(qr)}>
                    {qr}
                  </button>
                ))}
              </div>
            )}

            {/* input */}
            <div className="cb-input">
              <input
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') send(input);
                }}
              />
              <button onClick={() => send(input)} aria-label="Send message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
