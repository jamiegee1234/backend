import React, { useEffect } from 'react';

interface ToastProps {
    message: string;
    type: 'success' | 'error';
    onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const baseClasses = "fixed bottom-5 right-5 p-4 rounded-lg shadow-lg text-white max-w-sm z-50 animate-slide-in-up border";
    const typeClasses = {
        success: "bg-green-500/80 backdrop-blur-sm border-green-300",
        error: "bg-red-500/80 backdrop-blur-sm border-red-300"
    };

    return (
        <div className={`${baseClasses} ${typeClasses[type]}`}>
            <div className="flex items-center">
                <span className="font-semibold mr-2">{type === 'success' ? 'Success!' : 'Error!'}</span>
                <p>{message}</p>
                <button onClick={onClose} className="ml-4 text-xl font-bold opacity-70 hover:opacity-100">&times;</button>
            </div>
        </div>
    );
};