import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {assets} from "../assets/assets"
import {useClerk, useUser,UserButton} from "@clerk/clerk-react"

const BookIcon=()=>(
     <svg className="w-4 h-4 text-gray-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4" />
</svg>
)
const Navbar = () => {
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Hotels', path: '/rooms' },
        { name: 'Experience', path: '/' },
        { name: 'About', path: '/about' },
    ];


    
   

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const {openSignIn }=useClerk()
    const {user}=useUser()
    const  navigate=useNavigate()
    const location=useLocation()

    useEffect(() => {
if(location.pathname !=="/"){
    setIsScrolled(true);
    return;

}

else{
    setIsScrolled(false)
}
setIsScrolled(prev=>location.pathname !=="/" ? true :prev)

        const handleScroll = () => {
            setIsScrolled(window.scrollY> 10);
        };
       window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location.pathname]);

    return (
    
          
            <nav className={`fixed top-0 left-0  w-full flex  items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${isScrolled ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4" : "py-4 md:py-6"}`}>
 
                {/* Logo */}
                <Link to="/">
                 <img src={assets.logo} alt="logo"  className={`h-9 ${isScrolled &&"invert opacity-80"}`}/>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-4 lg:gap-8">
                    {navLinks.map((link, i) => (
                        <Link key={i} to={link.path} className={`group flex flex-col gap-0.5 ${isScrolled ? "text-gray-700" : "text-white"}`}>
                            {link.name}
                            <div className={`${isScrolled ? "bg-gray-700" : "bg-white"} h-0.5 w-0 group-hover:w-full transition-all duration-300`} />
                        </Link>
                    ))}
                   
                </div>

                {/* Desktop Right */}
                <div className="hidden md:flex items-center gap-4">
                   <img src={assets.searchIcon} alt="search" className={`$ {isScrolled && "invert"} transition-all duration-500`} />


                   {user ?
                   (<UserButton>
                    <UserButton.MenuItems>
                        <UserButton.Action label="My Booking" labelIcon={<BookIcon/>} onClick={()=>navigate("/my-bookings")}/>
                    </UserButton.MenuItems>
                   </UserButton>)
                    :
                    ( <button onClick={openSignIn }  className={`px-8 py-2.5 rounded-full ml-4 transition-all duration-500 ${isScrolled ? "text-white bg-black" : "bg-white text-black"}`}>
                        Login
                    </button>)}
                   
                </div>

                {/* Mobile Menu Button */}
                
                <div className="flex items-center gap-3 md:hidden">
                    {user && <UserButton>
                    <UserButton.MenuItems>
                        <UserButton.Action label="My Booking" labelIcon={<BookIcon/>} onClick={()=>navigate("/my-bookings")}/>
                    </UserButton.MenuItems>
                   </UserButton>}
<svg  onClick={()=>setIsMenuOpen(!isMenuOpen )} className={`${isScrolled && "invert"} h-10`} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>menu-hamburger</title> <g id="Layer_2" data-name="Layer 2"> <g id="invisible_box" data-name="invisible box"> <rect width="48" height="48" fill="none"></rect> </g> <g id="icons_Q2" data-name="icons Q2"> <g> <path d="M42,12a2,2,0,0,1-2,2H8a2,2,0,0,1-2-2H6a2,2,0,0,1,2-2H40a2,2,0,0,1,2,2Z"></path> <path d="M42,24a2,2,0,0,1-2,2H8a2,2,0,0,1-2-2H6a2,2,0,0,1,2-2H40a2,2,0,0,1,2,2Z"></path> <path d="M42,36a2,2,0,0,1-2,2H8a2,2,0,0,1-2-2H6a2,2,0,0,1,2-2H40a2,2,0,0,1,2,2Z"></path> </g> </g> </g> </g></svg>



        
                </div>

                {/* Mobile Menu */}
                <div className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center pt-[50%] md:justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
                    <img src={assets.closeIcon} alt="close-mune"  className="h-6.5"/>

                    
                    </button>

                    {navLinks.map((link, i) => (
                        <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
                            {link.name}
                        </a>
                    ))}

               { user &&    <button onClick={()=>navigate("/owner")} className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer transition-all" >
                     Dashboard
                    </button>}

                  {!user &&  <button onClick={openSignIn }  className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500">
                        Login
                    </button>}
                </div>
            </nav>
    
    );
}

export default Navbar