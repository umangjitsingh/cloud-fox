import React from 'react';
import {useDispatch, useSelector} from "react-redux";
import {ArrowDown01Icon, MenuIcon, SearchIcon, XIcon, User2Icon, LogOutIcon} from "lucide-react";
import {setSearchQuery, setSortBy} from "../redux/fileSlice.js";
import {Dropdown, DropdownItem} from "./ui/Dropdown.jsx";
import {SORT_OPTIONS} from "../assets/assets.jsx";
import {logoutUser} from "../redux/authSlice.js";

function Header({onMobileMenuToggle}) {
    const dispatch = useDispatch();
    const {user} = useSelector((state) => state.auth);
    const {searchQuery, sortBy} = useSelector((state) => state.file);
    return (
        <header
            className=" h-18 sticky top-0 z-30 backdrop-blur-md border-b border-slate-200 px-4 md:px-6 flex items-center justify-between gap- bg-white/90 ">
            {/*    left*/}
            <div className="flex items-center gap-3 flex-1 max-w-xl">
                <button type="button" onClick={onMobileMenuToggle}
                        className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 md:hidden">
                    <MenuIcon size={20}/>
                </button>
            </div>

            <div className="relative flex-1 ">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <SearchIcon size={18}/>
                </div>
                <input type="text" value={searchQuery} onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                       placeholder="Search files and folders..."
                        className="w-4/6 bg-slate-100 border border-slate-200 focus:bg-white focus:border-pink-600 focus:ring-1 focus:ring-pink-600 rounded-xl text-sm text-slate-900 placeholder-slate-400 pl-10 pr-4 py-2 outline-none transition"
                />
                {searchQuery && (
                    <button onClick={()=>dispatch(setSearchQuery(""))} className="absolute right-10 top-2">
                        <XIcon size={20} className="text-red-800 font-bold"/>
                    </button>
                )}
            </div>

            {/*    right*/}
            <div className="flex items-center gap-2">
                <Dropdown trigger={
                              <button type="button" className="flex items-center gap-2 px-4 py-2 bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition">
                                  <ArrowDown01Icon className="h-4 w-4 text-slate-500"/>
                                  <span className="hidden sm:inline">Sort</span>
                              </button> }>
                    {SORT_OPTIONS.map((opt)=>(
                        <DropdownItem key={opt.value} onClick={()=>dispatch(setSortBy(opt.value))}>
                            <span className={sortBy === opt.value ? "text-amber-800 font-semibold" :"" }>
                                {opt.label}
                            </span>
                        </DropdownItem>
                    ))}
                </Dropdown>

                <Dropdown trigger={
                               <button type="button" className=" size-10 rounded-full bg-orange-700 text-white font-semibold flex items-center justify-center px-4 py-2  border border-slate-200 hover:bg-orange-900 text-xs transition cursor-pointer" >
                                   {user?.name  ? user?.name.charAt(0).toUpperCase() : <User2Icon/>}
                               </button>
                          }>
<div className="px-4 py-2 border-b border-slate-200">
    <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
    <p className="text-xs truncate text-slate-500">{user?.email}</p>
    <DropdownItem icon={LogOutIcon} danger onClick={()=>dispatch(logoutUser())}>Logout</DropdownItem>
</div>
                </Dropdown>

            </div>


        </header>
    );
}

export default Header;