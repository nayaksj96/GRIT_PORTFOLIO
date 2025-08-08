import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
    const baseClasses = "bg-[#1f1f1f] border border-[#383838] rounded-3xl p-6 lg:p-8 transition-all duration-300 group";
    const hoverClasses = onClick ? "hover:border-lime-400 hover:shadow-lg hover:shadow-lime-900/50 cursor-pointer" : "";
    
    return (
        <div className={`${baseClasses} ${hoverClasses} ${className}`} onClick={onClick}>
            {children}
        </div>
    );
};

export default Card;
