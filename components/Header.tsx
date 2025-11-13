
import React from 'react';
import { SparklesIcon } from './Icons';

export const Header: React.FC = () => (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto">
            <h1 className="text-xl font-bold text-center text-gray-100 flex items-center justify-center gap-2">
                <SparklesIcon />
                AI Mannequin Studio
            </h1>
        </div>
    </header>
);
