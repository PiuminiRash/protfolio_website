import React from "react";

const TabButton = ({ active , selectTab , children }) => {
    const buttonClasses = active 
        ? 'text-white border-b border-yellow-500' 
        : 'text-orange';

        return (
            <button onClick={selectTab}>
                <p className={`mr-10 font-semibold hover:text-white ${buttonClasses}`}>
                    {children}
                </p>
            </button>
        );
};

export default TabButton;