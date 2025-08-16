import React, { useState, useRef, useEffect } from 'react';
import { SparklesIcon, PaperAirplaneIcon } from '../Icons';
import { getAIHelpResponse } from '../../services/geminiService';
import { ChatMessage } from '../../types';

export const AIHelperView: React.FC = () => {
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
        { role: 'model', text: 'Hello! How can I help you with your game development today?' }
    ]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatHistory]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;

        const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', text: userInput }];
        setChatHistory(newHistory);
        setUserInput('');
        setIsLoading(true);

        try {
            const modelResponse = await getAIHelpResponse(newHistory, userInput);
            setChatHistory(prev => [...prev, { role: 'model', text: modelResponse }]);
        } catch (error) {
            console.error("Failed to get AI response", error);
            setChatHistory(prev => [...prev, { role: 'model', text: "Sorry, I couldn't connect to the AI service." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col">
            <header className="flex items-center space-x-4 pb-6 border-b border-slate-700">
                <SparklesIcon className="w-12 h-12 text-cyan-400" />
                <div>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">AI Helper</h1>
                    <p className="text-lg text-gray-400 mt-1">Your creative partner for coding, design, and more.</p>
                </div>
            </header>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatHistory.map((message, index) => (
                    <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                        {message.role === 'model' && (
                            <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0">
                                <SparklesIcon className="w-5 h-5 text-white" />
                            </div>
                        )}
                        <div className={`max-w-xl p-3 rounded-lg ${message.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-gray-200'}`}>
                            <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0">
                            <SparklesIcon className="w-5 h-5 text-white" />
                        </div>
                        <div className="max-w-xl p-3 rounded-lg bg-slate-700 text-gray-200">
                           <div className="flex items-center space-x-1">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
                           </div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="mt-4 p-4 bg-slate-800 border-t border-slate-700 rounded-b-lg">
                <div className="relative">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="Ask for a code snippet, a story idea, or a debug tip..."
                        className="w-full bg-slate-700 text-white p-3 pr-12 rounded-lg border border-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        disabled={isLoading}
                    />
                    <button type="submit" className="absolute inset-y-0 right-0 flex items-center pr-3" disabled={isLoading || !userInput.trim()}>
                        <PaperAirplaneIcon className={`w-6 h-6 ${userInput.trim() ? 'text-blue-500' : 'text-gray-500'}`} />
                    </button>
                </div>
            </form>
        </div>
    );
};
