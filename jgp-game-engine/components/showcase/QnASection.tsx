import React, { useState, useRef, useEffect } from 'react';
import { askQuestion } from '../../services/gloryGeminiService';
import { SendIcon, BotIcon, UserIcon, SourceIcon, LoadingIcon } from '../Icons';

const QnASection = () => {
  const [messages, setMessages] = useState([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userMessage = { id: Date.now().toString(), role: 'user', text: query };
    setMessages(prev => [...prev, userMessage]);
    setQuery('');
    setIsLoading(true);
    setError(null);

    try {
      const { text, sources } = await askQuestion(query);
      const botMessage = { id: (Date.now() + 1).toString(), role: 'model', text, sources };
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(errorMessage);
      const errorBotMessage = { id: (Date.now() + 1).toString(), role: 'model', text: `Sorry, there was an error: ${errorMessage}` };
      setMessages(prev => [...prev, errorBotMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const initialMessage = {
    id: '0',
    role: 'model',
    text: "I am G.M., your guide to the Glory Management engine. Ask me anything about building the next superstar."
  };

  return React.createElement('section', { id: "qna", className: "my-16 md:my-24" },
    React.createElement('h2', { className: "text-3xl md:text-4xl font-bold text-center text-cyan-300 mb-12 tracking-widest uppercase" }, "Ask G.M."),
    React.createElement('div', { className: "max-w-3xl mx-auto bg-slate-800/50 border border-slate-700 rounded-lg shadow-2xl shadow-slate-950/50 flex flex-col", style: { height: '70vh' } },
      React.createElement('div', { className: "flex-1 p-4 md:p-6 space-y-4 overflow-y-auto" },
        [initialMessage, ...messages].map(message => 
          React.createElement(ChatMessage, { key: message.id, message: message })
        ),
        isLoading && React.createElement(LoadingMessage),
        React.createElement('div', { ref: messagesEndRef })
      ),
      error && React.createElement('div', { className: "p-4 text-red-400 border-t border-slate-700" }, error),
      React.createElement('form', { onSubmit: handleSubmit, className: "p-4 border-t border-slate-700 flex items-center gap-2" },
        React.createElement('input', {
          type: "text",
          value: query,
          onChange: (e) => setQuery(e.target.value),
          placeholder: "Ask about managing actors, athletes, etc...",
          className: "flex-1 bg-slate-700 border border-slate-600 rounded-full py-2 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50",
          disabled: isLoading,
        }),
        React.createElement('button', { type: "submit", className: "bg-cyan-500 rounded-full p-3 text-slate-900 hover:bg-cyan-400 disabled:bg-slate-600 transition-colors", disabled: isLoading },
          React.createElement(SendIcon)
        )
      )
    )
  );
};


const ChatMessage = (props) => {
    const { message } = props;
    return React.createElement('div', { className: `flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}` },
      message.role === 'model' && React.createElement('div', { className: "w-8 h-8 flex-shrink-0 bg-cyan-400/20 rounded-full flex items-center justify-center border border-cyan-400/50" }, React.createElement(BotIcon)),
      React.createElement('div', { className: `max-w-md md:max-w-lg p-3 rounded-lg ${message.role === 'user' ? 'bg-slate-700' : 'bg-slate-900/70'}` },
        React.createElement('p', { className: "whitespace-pre-wrap text-slate-300" }, message.text),
        message.sources && message.sources.length > 0 && (
          React.createElement('div', { className: "mt-3 pt-3 border-t border-slate-700" },
            React.createElement('h4', { className: "text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5" }, React.createElement(SourceIcon), ' Sources:'),
            React.createElement('div', { className: "flex flex-col space-y-1" },
              message.sources.map((source, index) => 
                React.createElement('a', { 
                  key: index, 
                  href: source.web.uri, 
                  target: "_blank", 
                  rel: "noopener noreferrer",
                  className: "text-xs text-cyan-400 hover:text-cyan-300 hover:underline truncate"
                },
                  source.web.title || source.web.uri
                )
              )
            )
          )
        )
      ),
      message.role === 'user' && React.createElement('div', { className: "w-8 h-8 flex-shrink-0 bg-slate-600 rounded-full flex items-center justify-center border border-slate-500" }, React.createElement(UserIcon))
    );
};

const LoadingMessage = () => (
    React.createElement('div', { className: "flex items-start gap-3" },
        React.createElement('div', { className: "w-8 h-8 flex-shrink-0 bg-cyan-400/20 rounded-full flex items-center justify-center border border-cyan-400/50" }, React.createElement(BotIcon)),
        React.createElement('div', { className: "max-w-md md:max-w-lg p-3 rounded-lg bg-slate-900/70 flex items-center space-x-2" },
            React.createElement(LoadingIcon),
            React.createElement('span', { className: "text-slate-400 text-sm" }, "G.M. is thinking...")
        )
    )
);


export default QnASection;
