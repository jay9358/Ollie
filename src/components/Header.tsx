
import React from 'react';
import { ArrowRightIcon, WindowIcon } from '../constant';

const Header = () => {
    return (
        <header className="bg-white border-b border-gray-200">
            <div className="max-w-screen-2xl mx-auto flex justify-between items-center py-3 px-6">
                <div className="flex items-center gap-3">
                    
                    <span className="font-sanseri bold text-3xl tracking-tighter">Ollie</span>
                </div>
                <div className="flex items-center gap-4">
                    <WindowIcon />
                    <button className="bg-black text-white px-5 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium hover:bg-gray-800 transition-colors">
                        Talk to us
                        <ArrowRightIcon />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
