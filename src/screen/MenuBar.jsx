import React from 'react';
import { Menu, Search, RefreshCw, Settings, Grip, User } from 'lucide-react';

const MenuBar = ({ toggleSidebar }) => {
    return (
        <header className="fixed top-0 w-full h-16 bg-white border-b border-gray-200 flex items-center px-4 justify-between z-50">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-3 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <Menu className="w-6 h-6 text-gray-600" />
                </button>
                <div className="flex items-center gap-2">
                    <img src="https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png" alt="Keep" className="w-10 h-10" />
                    <span className="text-xl text-gray-600 font-normal">Keep</span>
                </div>
            </div>

            <div className="flex-1 max-w-2xl mx-8 hidden md:block">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-500" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search"
                        className="block w-full pl-12 pr-3 py-3 bg-gray-100 border-transparent text-gray-900 placeholder-gray-500 rounded-lg focus:outline-none focus:bg-white focus:shadow-md transition-all sm:text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                <div className="flex items-center gap-1">
                    <button className="p-3 hover:bg-gray-100 rounded-full text-gray-600">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button className="p-3 hover:bg-gray-100 rounded-full text-gray-600">
                        <Settings className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex items-center gap-2 pl-4">
                    <button className="p-3 hover:bg-gray-100 rounded-full text-gray-600">
                        <Grip className="w-5 h-5" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded-full text-gray-600">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-medium">
                            U
                        </div>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default MenuBar;
