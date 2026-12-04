import React, {useRef} from 'react';
import {useSelector} from "react-redux";
import {useLocation} from "react-router-dom";
import {FolderPlusIcon, HardDriveIcon, HardDriveUploadIcon, PlusIcon, Trash2Icon, UsersIcon} from "lucide-react";
import {Dropdown, DropdownItem} from "./ui/Dropdown.jsx";
import {Link} from 'react-router-dom'
import {ProgressBar} from "./ui/ProgressBar.jsx";
import {formatBytes} from "../assets/assets.jsx";
import {useDrive} from "../hooks/useDrive.js";

function Sidebar({isMobileOpen, setIsMobileOpen}) {
    const {isLoading, storage_limit, storage_used} = useSelector((state) => state.file);
    const {createNewFolder, uploadFiles} = useDrive();
    const location = useLocation();
    const fileInputRef = useRef(null);

    const used_percentage = Math.min(100, Math.round((storage_used / storage_limit) * 100));
    const navItems = [
        {label: "My Drive", path: "/", icon: HardDriveIcon},
        {label: "Shared Files", path: "/shared", icon: UsersIcon},
        {label: "Trash", path: "/trash", icon: Trash2Icon}
    ]

    return (
        <>
            {isMobileOpen && (
                <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden" onClick={() => setIsMobileOpen(false)}/>
            )}

            <aside
                className={`fixed top-0 left-0 bottom-0 z-40 w-78 border-r border-white/10 bg-zinc-900 flex flex-col transition-transform duration-400 md:translate-x-0 ${
                    isMobileOpen ? "translate-x-0" : "-translate-x-full p-4"
                }`}>
                <h1 className="font-bold text-3xl logo flex text-red-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 80 80">
                        <g fill="none">
                            <path fill="#2f80ed" d="m40 68l-.65 1.891a2 2 0 0 0 1.3 0zm-4.22-1.452l-.651 1.891zM42 26.928a2 2 0 0 0-4 0zm2.22 39.62l-.65-1.891zm21.527-15.574a2 2 0 0 0-3.494-1.948zm-48-1.948a2 2 0 0 0-3.494 1.948zM40.65 66.109l-4.221-1.452l-1.301 3.782l4.22 1.452zM38 26.929V68h4V26.928zm2.65 42.962l4.221-1.452l-1.301-3.782l-4.22 1.452zm4.221-1.452a38.1 38.1 0 0 0 20.876-17.465l-3.494-1.948a34.1 34.1 0 0 1-18.683 15.63zm-8.441-3.782a34.1 34.1 0 0 1-18.683-15.631l-3.494 1.948A38.1 38.1 0 0 0 35.13 68.44z"></path>
                            <path fill="#9b51e0" stroke="#9b51e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="m16 42l5 8H11l4.883-7.813zm48 0l5 8H59l4.883-7.813z"></path>
                            <path fill="#56ccf2" stroke="#2f80ed" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M36.536 14a6.928 6.928 0 1 1 6.928 12a6.928 6.928 0 0 1-6.928-12"></path>
                            <path stroke="#9b51e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M32 36h16"></path>
                        </g>
                    </svg>

                    CloudHook
                </h1>

                <div className="pt-6 ">
                    <input
                        className="hidden"
                        type="file"
                        ref={fileInputRef}
                        multiple
                        onChange={async (e) => {
                            await uploadFiles(e.target.files);
                            e.target.value = "";
                        }}
                    />
                    <Dropdown trigger={
                                   <button type="button" disabled={isLoading}
                                           className="w-full flex items-center justify-center gap-2 px-4 py-3 text-white font-semibold rounded-lg transition-all disabled:opacity-50 cursor-pointer bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500">
                                      <PlusIcon className="size-4.5"/>
                                      <span>New Item</span>
                                  </button>
                              }
                              align='left' className='w-30'>
                        <DropdownItem icon={HardDriveUploadIcon} onClick={() => fileInputRef.current?.click()}>Upload
                            Files</DropdownItem>
                        <DropdownItem icon={FolderPlusIcon} onClick={async () => {
                            const name = prompt("Folder name");
                            if (name) await createNewFolder(name);
                        }}>New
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
                                className={`flex items-center gap-3 py-2.5 px-2.5 text-sm font-medium rounded-lg border ${
                                    isActive ? "bg-violet-500/15 border-violet-500/40 text-violet-200" : "border-transparent text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
                                }`}
                            >
                                <Icon size={20}/>
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-4 border-t border-white/10 bg-zinc-900/60">
                    <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-zinc-400 font-medium">Storage</span>
                        <span className="text-zinc-200 font-semibold">{used_percentage}%</span>
                    </div>
                    <ProgressBar progress={used_percentage} color={used_percentage >90 ? "bg-red-500" : used_percentage > 70 ? "bg-amber-500" :"bg-emerald-500"}/>
                    <p className="mt-2 text-xs text-zinc-500">{`${formatBytes(storage_used)} of ${formatBytes(storage_limit)} used.`}</p>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;