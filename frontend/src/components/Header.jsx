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
            className="gap- sticky top-0 z-30 flex h-18 items-center justify-between border-b border-white/10 bg-zinc-950/80 px-4 backdrop-blur-md md:px-6">
            {/*    left*/}
            <div className="flex max-w-xl flex-1 items-center gap-3">
                <button type="button" onClick={onMobileMenuToggle}
                        className="rounded-xl p-2 text-zinc-400 hover:bg-white/10 hover:text-zinc-100 md:hidden">
                    <MenuIcon size={20}/>
                </button>
            </div>

            <div className="relative flex-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                    <SearchIcon size={18}/>
                </div>
                <input type="text" value={searchQuery} onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                       placeholder="Search files and folders..."
                       className="w-4/6 rounded-xl border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-sm text-zinc-100 placeholder-zinc-500 transition outline-none focus:border-violet-500 focus:bg-white/10 focus:ring-1 focus:ring-violet-500"
                />
                {searchQuery && (
                    <button onClick={() => dispatch(setSearchQuery(""))} className="absolute top-2 right-10">
                        <XIcon size={20} className="font-bold text-zinc-400 hover:text-zinc-200"/>
                    </button>
                )}
            </div>

            {/*    right*/}
            <div className="flex items-center gap-2">
                <Dropdown trigger={
                               <button type="button"
                                       className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/10 hover:text-zinc-100">
                                  <ArrowDown01Icon className="h-4 w-4 text-zinc-500"/>
                                  <span className="hidden sm:inline">Sort</span>
                              </button>}>
                    {SORT_OPTIONS.map((opt) => (
                        <DropdownItem key={opt.value} onClick={() => dispatch(setSortBy(opt.value))}>
                            <span className={sortBy === opt.value ? "font-semibold text-violet-300" : ""}>
                                {opt.label}
                            </span>
                        </DropdownItem>
                    ))}
                </Dropdown>

                <Dropdown trigger={
                               <button type="button"
                                       className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-violet-500/40 bg-linear-to-br from-violet-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white transition hover:from-violet-500 hover:to-fuchsia-500">
                                  {user?.name ? user?.name.charAt(0).toUpperCase() : <User2Icon/>}
                              </button>
                          }>
                    <div className=" px-4 py-2">
                        <p className="text-sm font-semibold text-zinc-100">{user?.name}</p>
                        <p className="truncate text-xs text-zinc-500">{user?.email}</p>
                        <DropdownItem icon={LogOutIcon} danger className="hover:bg-violet-700/90 rounded-md mt-1"
                                      onClick={() => dispatch(logoutUser())}>Logout</DropdownItem>
                    </div>
                </Dropdown>

            </div>


        </header>
    );
}

export default Header;