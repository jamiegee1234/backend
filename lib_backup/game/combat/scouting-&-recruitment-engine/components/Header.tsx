import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="bg-navy-dark/80 backdrop-blur-sm shadow-md z-10 sticky top-0">
            <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
                <h1 className="text-xl md:text-2xl font-bold text-slate-light">
                    JGP Prospect Matrix
                </h1>
                <div className="flex items-center space-x-4">
                     <div className="w-10 h-10 bg-gradient-to-r from-navy-light to-slate-light/20 rounded-full flex items-center justify-center text-accent-cyan font-bold ring-2 ring-accent-cyan/50">
                        JGP
                    </div>
                </div>
            </div>
        </header>
    );
};