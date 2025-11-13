
import React from 'react';

type OptionButtonProps = {
    label: string;
    isSelected: boolean;
    onClick: () => void;
    disabled?: boolean;
};

export const OptionButton: React.FC<OptionButtonProps> = ({ label, isSelected, onClick, disabled = false }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`w-full px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 ${
            isSelected
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
        } ${
            disabled 
                ? 'opacity-50 cursor-not-allowed'
                : ''
        }`}
    >
        {label}
    </button>
);