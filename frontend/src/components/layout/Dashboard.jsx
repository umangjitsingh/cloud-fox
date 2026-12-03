import React, {useState} from 'react';
import{Outlet} from "react-router-dom";
import Sidebar from "../Sidebar.jsx";
import Header from "../Header.jsx";


function Dashboard() {
    const[isMobileOpen,setIsMobileOpen]=useState(false);
    const[isCreateFolderOpen,setIsCreateFolderOpen]=useState(false)


    return (
        <div className="w-full h-screen bg-[#EFC9FF]">
            <Header onMobileMenuToggle={()=>setIsMobileOpen(!isMobileOpen)}/>
            <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} onCreateFolderClick={()=>setIsCreateFolderOpen(true)}/>
            <div className="md:ml-64">
                <Outlet/>
            </div>
        </div>
    );
}

export default Dashboard;