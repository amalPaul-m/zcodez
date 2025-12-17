import { useState, useRef, useEffect } from 'react';
import './header.css';
import DropDown from "./dropdown/dropdown.jsx";
import ServicesDropdown from "./sevicesDropdown/servicesDropdown.jsx";
import { Link } from "react-router-dom";
import Logo from '../../../../public/logo.png';

const Header = () => {

    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [servicesDropdownVisible, setServicesDropdownVisible] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
    const handleClickOutside = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
        setDropdownVisible(false);
        setServicesDropdownVisible(false);
        }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const closeAllDropdowns = () => {
        setDropdownVisible(false);
        setServicesDropdownVisible(false);
    };


    return (
        <>
        <nav className="text-[#717171] fixed w-full z-20 top-0 start-0 border-default container mx-auto px-4">
            <div className="flex flex-wrap justify-between items-center mx-auto p-4">
                <a href="" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src={Logo} className="h-15" alt="Flowbite Logo" />
                </a>
                <button onClick={() => {
                        closeAllDropdowns();
                        setMenuOpen(!menuOpen);
                    }}
                    data-collapse-toggle="mega-menu-full" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-lg md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-default" aria-controls="mega-menu-full" aria-expanded="false">
                    <span className="sr-only">Open main menu</span>
                    <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
                </button>
                <div id="mega-menu-full" ref={menuRef} className={`${menuOpen ? "block backdrop-blur-md" : "hidden"} md:flex items-center justify-between w-full md:w-auto md:order-1`}>
                    <ul className="flex flex-col mt-4 font-medium md:flex-row md:mt-0 md:space-x-8 rtl:space-x-reverse">
                        <li className='hover:text-blue-500'>
                            <Link to='/' className="block py-2 px-3 text-heading hover:text-fg-brand border-b border-light hover:bg-neutral-secondary-soft md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0" aria-current="page">Home</Link>
                        </li>
                        <li className='hover:text-blue-400'>
                            <button onClick={() => {
                                closeAllDropdowns();
                                setServicesDropdownVisible(prev => !prev);
                                }}
                                id="mega-menu-full-dropdown-button" data-collapse-toggle="mega-menu-full-dropdown" className="flex items-center justify-between w-full py-2 px-3 font-medium text-heading border-b border-light md:w-auto hover:bg-neutral-secondary-soft md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">
                                Services
                                <svg class="w-4 h-4 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/></svg>
                            </button>    
                        </li>   
                        <li className='hover:text-blue-400'>
                            <Link to='/solutions' onClick={closeAllDropdowns} class="block py-2 px-3 text-heading hover:text-fg-brand border-b border-light hover:bg-neutral-secondary-soft md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">Solutions</Link>
                        </li>
                            <li className='hover:text-blue-400'>
                            <button onClick={() => {
                                closeAllDropdowns();
                                setDropdownVisible(prev => !prev);
                                }}
                                id="mega-menu-full-dropdown-button" data-collapse-toggle="mega-menu-full-dropdown" className="flex items-center justify-between w-full py-2 px-3 font-medium text-heading border-b border-light md:w-auto hover:bg-neutral-secondary-soft md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">
                                Capabilities
                                <svg class="w-4 h-4 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/></svg>
                            </button>
                        </li>
                        <li className='hover:text-blue-400'>
                            <Link to='/careers' onClick={closeAllDropdowns} class="block py-2 px-3 text-heading hover:text-fg-brand border-b border-light hover:bg-neutral-secondary-soft md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">Careers</Link>
                        </li>
                        <li className='hover:text-blue-400'>
                            <Link to='/credo' onClick={closeAllDropdowns} class="block py-2 px-3 text-heading hover:text-fg-brand border-b border-light hover:bg-neutral-secondary-soft md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">Credo</Link>
                        </li>
                        <li className='hover:text-blue-400'>
                            <Link to='/contact' onClick={closeAllDropdowns} class="block py-2 px-3 text-heading hover:text-fg-brand border-b border-light hover:bg-neutral-secondary-soft md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>

            {dropdownVisible && <DropDown />}
            {servicesDropdownVisible && <ServicesDropdown />}
            
        </nav>

        </>
        );
};
export default Header;