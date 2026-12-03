import React, {useRef} from 'react';
import {useSelector} from "react-redux";
import {useLocation} from "react-router-dom";
import {FolderPlusIcon, HardDriveIcon, HardDriveUploadIcon, PlusIcon, Trash2Icon, UsersIcon} from "lucide-react";
import {Dropdown, DropdownItem} from "./ui/Dropdown.jsx";
import {Link} from 'react-router-dom'
import {ProgressBar} from "./ui/ProgressBar.jsx";
import {formatBytes} from "../assets/assets.jsx";

function Sidebar({isMobileOpen, setIsMobileOpen,onCreateFolderClick}) {
    const {user} = useSelector((state) => state.auth);
    const {currentFolderId, isLoading, storage_limit, storage_used} = useSelector((state) => state.file);
    const location = useLocation();
    const fileInputRef = useRef(null);

    const used_percentage = Math.min(100, Math.round((storage_used / storage_limit) * 100));
    const navItems = [
        {label: "My Drive", path: "/", icon: HardDriveIcon},
        {label: "Shared Files", path: "/shared", icon: UsersIcon},
        {label: "Trash", path: "/trash", icon: Trash2Icon}
    ]

    console.log(user, "-->", storage_used)
    return (
        <>
            {isMobileOpen && (
                <div className="fixed inset-0 z-40  backdrop-blur-xs md:hidden" onClick={() => setIsMobileOpen(false)}/>
            )}

            <aside
                className={`fixed top-0 left-0 bottom-0 z-40 w-78 border-r bg-white border-zinc-200 flex flex-col transition-transform duration-400 md:translate-x-0 ${
                    isMobileOpen ? "translate-x-0" : "-translate-x-full p-4"
                }`}>
                <h1 className="font-bold text-3xl logo flex">
                    <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24">
                        <g fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}>
                            <path fill="#ff6fa5" fillOpacity={0.55} fillRule="evenodd"
                                  d="m14.58 18.54l-1.48 1.01l-1.1.95l-1.1-.95l-1.48-1.01l-5.92-3.29l.54-.9l.42-.9l.3-.9l.15-.72l.09-.9l.01-6.38l.16-.47l.3-.27l.26-.06l.3.03l.47.22l3.15 2.69l.47.23l.53.08h2.7l.53-.08l.32-.13l.29-.21L17.5 4l.16-.1l.31-.12l.44-.01l.34.2l.15.24l.1.54v6l.06.9l.18.9l.3.9l.42.9l.54.9z"
                                  stroke="none"></path>
                            <path fill="#ff6f9c" fillOpacity={0.55}
                                  d="M7.4 14.55a1.15.7 0 1 0 2.3 0a1.15.7 0 1 0-2.3 0m6.9 0a1.15.7 0 1 0 2.3 0a1.15.7 0 1 0-2.3 0"
                                  stroke="none"></path>
                            <path stroke="#fff" strokeOpacity={0.9} strokeWidth={0.85}
                                  d="m15.47 7.99l-.63.39l-.59.21l-.75.11l-.81.02m-1.05 0z" className="wm-shine"></path>
                            <path
                                d="M12 20.5c-1-1-2.5-2-4-2.75l-4.5-2.5Q5 13 5 10.75v-6c0-1 .75-1.25 1.5-.75l3.01 2.58Q10 7 10.65 7h2.7q.65 0 1.14-.42L17.5 4c.75-.5 1.5-.25 1.5.75v6q0 2.25 1.5 4.5l-4.5 2.5c-1.5.75-3 1.75-4 2.75"
                                className="wm-k"></path>
                            <path d="M9.5 12.25v.5m5-.5v.5m-3.25 5h1.5l-.75.75zM6.5 7v2.5m11-2.5v2.5"
                                  className="wm-a"></path>
                            <path fill="#ff5c9a"
                                  d="M13.8 4.47c-.65-.51-1.55-1.16-1.55-1.93c0-.7.5-1.09.99-1.09c.34 0 .56.22.56.5c0-.28.22-.5.56-.5c.49 0 .99.39.99 1.09c0 .77-.9 1.42-1.55 1.93"
                                  className="wm-deco" stroke="none"></path>
                        </g>
                    </svg>
                    CloudFox
                </h1>

                <div className="pt-6 ">
                    <input className=" hidden" type="file" ref={fileInputRef} multiple/>
                    <Dropdown trigger={
                                   <button type="button" disabled={isLoading}
                                           className="w-full flex items-center justify-center gap-2 px-4 py-3 text-white font-semibold  rounded-lg transition-all disabled:opacipy-50 cursor-pointer bg-purple-700 hover:bg-purple-800">
                                      <PlusIcon className="size-4.5"/>
                                      <span>New Item</span>
                                  </button>
                              }
                              align='left' className='w-30'>
                        <DropdownItem icon={HardDriveUploadIcon} onClick={() => fileInputRef.current?.click()}>Upload
                            Files</DropdownItem>
                        <DropdownItem icon={FolderPlusIcon} onClick={() => onCreateFolderClick(false)}>New
                            Folder</DropdownItem>
                    </Dropdown>
                </div>

                <nav className="flex-1 mt-4.5  space-y-1.5 overflow-y-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                            item.path === "/"
                                ? location.pathname === "/" || location.pathname.startsWith("/drive")
                                : location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMobileOpen(false)}
                                className={`flex items-center gap-3  py-2.5 px-2.5 text-sm font-medium border border-gray-200 rounded-sm ${
                                    isActive ? " bg-linear-to-r from-purple-100 to-purple-200 border-r-4 border-purple-600" : "text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                <Icon size={20}/>
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-4 border-t border-slate-200 bg-slate-50">
                    <div className="flex items-center justify-between text-sx mb-2">
                        <span className="text-slate-600 font-medium">Storage</span>
                        <span className="text-slate-800 font-semibold">{used_percentage}%</span>
                    </div>
                    <ProgressBar progress={used_percentage} color={used_percentage >90 ? "bg-red-600" : used_percentage > 70 ? "bg-amber-500" :"bg-green-600"}/>
                    <p>{`${formatBytes(storage_used)} of ${formatBytes(storage_limit)} used.`}</p>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;