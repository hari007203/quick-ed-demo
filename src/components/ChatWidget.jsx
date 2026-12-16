import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import quickLogo from '../assets/quick-ed-logo.webp';
import { FiMessageCircle } from 'react-icons/fi';
import './ChatWidget.css';

const MAX_CHARS = 500;
const HISTORY_LIMIT = 6;
const WELCOME_ID = 'welcome';
const REQUEST_TIMEOUT_MS = 60000;
const POSITION_KEY = 'qe-chat-position';
const MARGIN = 8;
const clampPosition = (x, y, w, h) => {
  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft || 0;
  const top = viewport?.offsetTop || 0;
  const width = viewport?.width || window.innerWidth;
  const height = viewport?.height || window.innerHeight;
  return {
    x: Math.max(left + MARGIN, Math.min(x, left + Math.max(MARGIN, width - w - MARGIN))),
    y: Math.max(top + MARGIN, Math.min(y, top + Math.max(MARGIN, height - h - MARGIN))),
  };
};

const WELCOME =
  "Hi! I'm the Quick Ed Assistant. Ask me about our five programs, trainers, tools, brochure, enrollment, fees, batches or placement support.";

const SUGGESTIONS = [
  'What courses do you offer?',
  'What are the course fees?',
  'Who are the trainers?',
  'What tools will I learn?',
  'Do you provide placement support?',
];

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.4 20.4 20.9 12 3.4 3.6l.1 6.6L15 12 3.5 13.8z" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export default function ChatWidget({ initialOpen = false }) {
  const [open, setOpen] = useState(initialOpen);
  const [messages, setMessages] = useState([{ id: WELCOME_ID, role: 'assistant', content: WELCOME }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const panelRef = useRef(null);
  const bodyRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClick = useRef(false);
  const [position, setPosition] = useState(null);
  const [customPosition, setCustomPosition] = useState(false);
  const customPositionRef = useRef(false);
  const positionRef = useRef(null);
  const [launcherSize, setLauncherSize] = useState({ width: 52, height: 52 });
  const [footerAvoidTop, setFooterAvoidTop] = useState(null);
  const footerAvoidTopRef = useRef(null);
  const [footerLauncherHidden, setFooterLauncherHidden] = useState(false);
  const footerLauncherHiddenRef = useRef(false);
  const nextId = useRef(1);

  const place = useCallback((point, persist = false) => {
    const rect = launcherRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = clampPosition(point.x, point.y, rect.width, rect.height);
    positionRef.current = next;
    setPosition(next);
    customPositionRef.current = true;
    setCustomPosition(true);
    setLauncherSize({ width: rect.width, height: rect.height });
    if (persist) {
      setCustomPosition(true);
      try { localStorage.setItem(POSITION_KEY, JSON.stringify(next)); } catch { /* Storage unavailable. */ }
    }
  }, []);

  useLayoutEffect(() => {
    const launcher = launcherRef.current;
    if (!launcher) return;
    const rect = launcher.getBoundingClientRect();
    let saved;
    try { saved = JSON.parse(localStorage.getItem(POSITION_KEY)); } catch { /* Use default position. */ }
    if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      setCustomPosition(true);
      place(saved);
    } else {
      positionRef.current = { x: rect.left, y: rect.top };
      setLauncherSize({ width: rect.width, height: rect.height });
    }
    const resize = () => {
      const current = positionRef.current;
      if (current) {
        if (customPositionRef.current) place(current);
        else {
          const bounds = launcher.getBoundingClientRect();
          positionRef.current = { x: bounds.left, y: bounds.top };
          setLauncherSize({ width: bounds.width, height: bounds.height });
        }
      }
    };
    const visualViewport = window.visualViewport;
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    visualViewport?.addEventListener('resize', resize);
    visualViewport?.addEventListener('scroll', resize);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    observer?.observe(launcher);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
      visualViewport?.removeEventListener('resize', resize);
      visualViewport?.removeEventListener('scroll', resize);
      observer?.disconnect();
    };
  }, [place]);

  useEffect(() => {
    let frame = 0;
    const updateFooterClearance = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const footer = document.querySelector('.qed-footer-root');
        const launcher = launcherRef.current;
        if (!footer || !launcher) return;
        const footerRect = footer.getBoundingClientRect();
        const launcherRect = launcher.getBoundingClientRect();
        const footerVisible = footerRect.top < window.innerHeight && footerRect.bottom > 0;
        let nextTop = null;
        let hideLauncher = false;
        if (footerVisible) {
          const baseTop = customPositionRef.current && positionRef.current
            ? positionRef.current.y
            : window.innerHeight - launcherRect.height - (window.innerWidth <= 520 ? 12 : 24);
          if (baseTop + launcherRect.height > footerRect.top && baseTop < footerRect.bottom) {
            const availableTop = footerRect.top - launcherRect.height - 12;
            hideLauncher = availableTop < MARGIN;
            nextTop = Math.max(MARGIN, Math.round(availableTop / 4) * 4);
          }
        }
        if (nextTop !== footerAvoidTopRef.current) {
          footerAvoidTopRef.current = nextTop;
          setFooterAvoidTop(nextTop);
        }
        if (hideLauncher !== footerLauncherHiddenRef.current) {
          footerLauncherHiddenRef.current = hideLauncher;
          setFooterLauncherHidden(hideLauncher);
        }
      });
    };
    const footer = document.querySelector('.qed-footer-root');
    const resizeObserver = footer && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateFooterClearance) : null;
    if (footer) resizeObserver?.observe(footer);
    window.addEventListener('scroll', updateFooterClearance, { passive: true });
    window.addEventListener('resize', updateFooterClearance);
    updateFooterClearance();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateFooterClearance);
      window.removeEventListener('resize', updateFooterClearance);
      resizeObserver?.disconnect();
    };
  }, []);

  const pointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, moved: false };
    suppressClick.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    event.currentTarget.classList.add('is-dragging');
    place({ x: drag.left + dx, y: drag.top + dy });
  };
  const pointerEnd = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved && positionRef.current) {
      suppressClick.current = true;
      place(positionRef.current, true);
    }
    dragRef.current = null;
    event.currentTarget.classList.remove('is-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const moveWithKeyboard = (event) => {
    const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!delta || !positionRef.current) return;
    event.preventDefault();
    const step = event.shiftKey ? 32 : 10;
    place({ x: positionRef.current.x + delta[0] * step, y: positionRef.current.y + delta[1] * step }, true);
  };

  const closeChat = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open || !bodyRef.current) return;
    const body = bodyRef.current;
    body.scrollTo({ top: body.scrollHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [messages, busy, open]);

  useLayoutEffect(() => {
    if (!open || !panelRef.current) return;
    const panel = panelRef.current;
    const viewport = window.visualViewport;
    const update = () => {
      const height = viewport?.height || window.innerHeight;
      const bottom = Math.max(0, window.innerHeight - (viewport?.offsetTop || 0) - height);
      panel.style.setProperty('--chat-viewport-height', `${height}px`);
      panel.style.setProperty('--chat-viewport-bottom', `${bottom}px`);
    };
    update();
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 180);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeChat();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, closeChat]);

  const send = useCallback(
    async (raw) => {
      const text = (raw ?? input).trim();
      if (!text || busy) return;

      const history = messages
        .filter((m) => m.id !== WELCOME_ID && !m.error)
        .slice(-HISTORY_LIMIT)
        .map(({ role, content }) => ({ role, content }));

      setMessages((prev) => [...prev, { id: `u${nextId.current++}`, role: 'user', content: text }]);
      setInput('');
      if (inputRef.current) inputRef.current.style.height = 'auto';
      setBusy(true);

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, history }),
          signal: controller.signal,
        });

        if (!res.ok) {
          const friendly =
            res.status === 429
              ? "You're sending messages a little too fast. Please wait a minute and try again."
              : "I couldn't reach the assistant right now. Please try again in a moment.";
          throw Object.assign(new Error(friendly), { friendly: true });
        }

        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { id: `a${nextId.current++}`, role: 'assistant', content: data.answer },
        ]);
      } catch (err) {
        const friendly =
          err.name === 'AbortError'
            ? 'The assistant took too long to respond. Please try again.'
            : err.friendly
              ? err.message
              : "I couldn't connect to the assistant. Please check your connection and try again.";
        setMessages((prev) => [
          ...prev,
          { id: `e${nextId.current++}`, role: 'assistant', content: friendly, error: true },
        ]);
      } finally {
        clearTimeout(timer);
        setBusy(false);
        inputRef.current?.focus();
      }
    },
    [busy, input, messages]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    send();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const handleInput = (e) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 110)}px`;
  };

  const clearConversation = () => {
    setMessages([{ id: WELCOME_ID, role: 'assistant', content: WELCOME }]);
    setInput('');
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.focus();
    }
  };

  return (
    <>
      <div
        ref={panelRef}
        className={`qed-chat-panel ${open ? 'is-open' : ''}`}
        style={customPosition && position ? {
          left: Math.max(MARGIN, Math.min(position.x + launcherSize.width - Math.min(392, window.innerWidth - 2 * MARGIN), window.innerWidth - Math.min(392, window.innerWidth - 2 * MARGIN) - MARGIN)),
          top: Math.max(MARGIN, Math.min(position.y + launcherSize.height / 2 > window.innerHeight / 2 ? position.y - Math.min(640, window.innerHeight - 2 * MARGIN) - MARGIN : position.y + launcherSize.height + MARGIN, window.innerHeight - Math.min(640, window.innerHeight - 2 * MARGIN) - MARGIN)),
          right: 'auto', bottom: 'auto', width: 'min(392px, calc(100vw - 16px))', height: 'min(640px, calc(100dvh - 16px))',
        } : undefined}
        role="dialog"
        aria-hidden={!open}
        inert={!open || undefined}
        aria-label="Quick Ed Assistant"
      >
        <header className="qed-chat-header">
          <span className="qed-chat-brand-logo">
            <img src={quickLogo} alt="" />
          </span>
          <div className="qed-chat-heading">
            <span className="qed-chat-title">Quick Ed Support</span>
            <span className="qed-chat-subtitle">Admissions &amp; Student Assistance</span>
            <span className="qed-chat-status">
              <i aria-hidden="true" /> Online
            </span>
          </div>
          <div className="qed-chat-actions">
            <button
              type="button"
              className="qed-chat-icon-btn"
              onClick={clearConversation}
              disabled={busy || messages.length === 1}
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <ClearIcon />
            </button>
            <button
              type="button"
              className="qed-chat-icon-btn"
              onClick={closeChat}
              title="Close chat"
              aria-label="Close chat"
            >
              <CloseIcon />
            </button>
          </div>
        </header>

        <div className="qed-chat-body" ref={bodyRef} role="log" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`qed-chat-row ${m.role}`}>
              {m.role === 'assistant' && (
                <span className="qed-chat-avatar">
                  <img src={quickLogo} alt="" />
                </span>
              )}
              <div className={`qed-chat-bubble ${m.role} ${m.error ? 'is-error' : ''}`}>{m.content}</div>
            </div>
          ))}

          {messages.length === 1 && (
            <div className="qed-chat-suggestions">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="qed-chat-chip"
                  onClick={() => send(s)}
                  disabled={busy}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {busy && (
            <div className="qed-chat-row assistant">
              <span className="qed-chat-avatar">
                <img src={quickLogo} alt="" />
              </span>
              <div className="qed-chat-typing" aria-label="Assistant is typing">
                <i />
                <i />
                <i />
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        <form className="qed-chat-composer" onSubmit={handleSubmit}>
          <textarea
            ref={inputRef}
            className="qed-chat-input"
            rows={1}
            maxLength={MAX_CHARS}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask about courses, fees, batches..."
            aria-label="Message"
          />
          <button
            type="submit"
            className="qed-chat-send"
            disabled={busy || !input.trim()}
            aria-label="Send message"
            title="Send"
          >
            <SendIcon />
          </button>
        </form>
      </div>

      <button
        ref={launcherRef}
        type="button"
        className={`qed-chat-launcher ${open ? 'is-open' : ''}`}
        onClick={() => {
          if (suppressClick.current) { suppressClick.current = false; return; }
          setOpen(true);
        }}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerEnd}
        onPointerCancel={pointerEnd}
        onLostPointerCapture={pointerEnd}
        onKeyDown={moveWithKeyboard}
        style={customPosition && position
          ? { left: position.x, top: footerAvoidTop === null ? position.y : Math.min(position.y, footerAvoidTop), right: 'auto', bottom: 'auto', visibility: footerLauncherHidden ? 'hidden' : undefined, pointerEvents: footerLauncherHidden ? 'none' : undefined }
          : footerAvoidTop !== null
            ? { left: 'auto', right: window.innerWidth <= 520 ? 12 : 24, top: footerAvoidTop, bottom: 'auto', visibility: footerLauncherHidden ? 'hidden' : undefined, pointerEvents: footerLauncherHidden ? 'none' : undefined }
            : undefined}
        aria-label="Need help? Chat with us"
        aria-description="Drag to move, or use arrow keys. Hold Shift for larger steps."
        aria-expanded={open}
        aria-hidden={footerLauncherHidden || undefined}
      >
        <FiMessageCircle className="qed-chat-pill-icon" aria-hidden="true" />
        <span className="qed-chat-launcher-copy">
          <span className="qed-chat-launcher-title">Need help?</span>
          <span className="qed-chat-launcher-sub">Chat with us</span>
        </span>
      </button>
    </>
  );
}
