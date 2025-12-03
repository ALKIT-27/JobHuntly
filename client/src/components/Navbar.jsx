// import React, { useState } from 'react'
// import { Link, NavLink } from 'react-router-dom';
// import {FaBarsStaggered, FaXmark} from "react-icons/fa6";

// import LogoutButton from './LogoutButton'; // Import LogoutButton
// // Import LogoutButton

// const Navbar = () => {
//     const [isMenuOpen, setIsMenuOpen] = useState(false);
//     const handleMenuToggler = () => {
//         setIsMenuOpen(!isMenuOpen)
//     }

//     const navItems = [
//         {path: "/", title: "Start a Search"},
//         {path: "/my-job", title: "My Jobs"},
//         {path: "/salary", title: "Salary Estimate"},
//         {path: "/post-job", title: "Post a Job"},
//     ]
//   return (
//     <header className='max-w-screen container mx-auto xl:px-24 px-4'>
//         <nav className="flex justify-between items-center py-6">
//             <a href="/" className="flex items-center gap-2 text-2xl text-black">
//                 <svg className="" 
//                 width="29" 
//                 height="30" 
//                 viewBox="0 0 29 30"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill = "none"
//                 >
//                     <circle
//                     cx= "12.0143"
//                     cy = "12.5143"
//                     r = "12.0143"
//                     fill = "#3575E2"
//                     fillOpacity = "0.4"
//                     />
//                     <circle cx = "16.9857" cy = "17.4857" r="12.0143" fill = "#3575E2" />
//                 </svg>
//                 <span className="">JobJunction</span>
//             </a>

//             {/* {NAV ITEMS FOR LARGE DEVICES} */}
//             <ul className="hidden md:flex gap-12">
//                 {
//                     navItems.map(({path, title}) => (
//                         <li key={path} className="text-base text-primary">
//                             <NavLink
//                             to={path}
//                     className={({ isActive}) => isActive ? "active": "" }
//                   >
//                     {title}
//                             </NavLink>
//                         </li>
//                     ))
//                 }
//             </ul>

//             {/* SIGNUP AND LOGIN BUTTON */}
//             <div className="text-base text-primary font-medium space-x-5 hidden lg:block">
//                 <Link to = "/login" className='py-2 px-5 border rounded'>Login</Link>
//                 <Link to = "/sign-up" className='py-2 px-5 border rounded bg-blue text-white'>Sign up</Link>
//                 {/* <Link to = "/LogoutButton" className='py-2 px-5 border rounded bg-blue text-white'>Logout</Link> */}
//             </div>

//             {/* MOBILE MENU */}
//             <div className="md:hidden block">
//                 <button onClick={handleMenuToggler}>
//                     {
//                         isMenuOpen ? <FaXmark className='w-5 h-5 text-primary'/> : <FaBarsStaggered className='w-5 h-5 text-primary'/>
//                     }
//                 </button>
//             </div>
//         </nav>

//         {/* NAV ITEMS FOR MOBILE */}
//         <div className={`px-4 bg-black py-5 rounded-sm ${isMenuOpen ? "" : "hidden"}`}>
//             <ul className="">
//             {navItems.map(({path, title}) => (
//                         <li key={path} className="text-base text-white first:text-white py-1">
//                             <NavLink
//                             to={path}
//                     className={({ isActive}) => isActive ? "active": "" }
//                   >
//                     {title}
//                             </NavLink>
//                         </li>
//                     ))
//                 }

// <li className="text-white py-1"><Link to = "/login">Login</Link></li>
// <li className="text-white py-1"><Link to = "/login">Logout</Link></li>
//             </ul>
//         </div>
//     </header>
//   )
// }

// export default Navbar;

import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import LogoutButton from "./LogoutButton";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    return () => unsubscribe();
  }, []);

  const navItems = [
    { path: "/", title: "Start a Search" },
    { path: "/my-job", title: "My Jobs" },
    { path: "/salary", title: "Salary Estimate" },
    { path: "/post-job", title: "Post a Job" },
  ];

  const handleMenuToggler = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="max-w-screen container mx-auto xl:px-24 px-4">
      <nav className="flex justify-between items-center py-6">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 text-2xl text-black">
          <svg width="29" height="30" fill="none">
            <circle cx="12" cy="12" r="12" fill="#3575E2" opacity="0.4" />
            <circle cx="17" cy="17" r="12" fill="#3575E2" />
          </svg>
          <span>JobHuntly</span>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-12">
          {navItems.map(({ path, title }) => (
            <li key={path} className="text-base text-primary">
              <NavLink
                to={path}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {title}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* RIGHT SIDE BUTTONS */}
        <div className="text-base text-primary font-medium space-x-5 hidden lg:block">
          {!currentUser ? (
            <>
              <Link to="/login" className="py-2 px-5 border rounded">
                Login
              </Link>
              <Link
                to="/sign-up"
                className="py-2 px-5 border rounded bg-blue text-white"
              >
                Sign up
              </Link>
            </>
          ) : (
            <>
              <span className="mr-3">Hi, {currentUser.displayName}</span>
              <LogoutButton />
            </>
          )}
        </div>

        {/* MOBILE BUTTON */}
        <div className="md:hidden block">
          <button onClick={handleMenuToggler}>
            {isMenuOpen ? (
              <FaXmark className="w-5 h-5 text-primary" />
            ) : (
              <FaBarsStaggered className="w-5 h-5 text-primary" />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`px-4 bg-black py-5 rounded-sm ${
          isMenuOpen ? "" : "hidden"
        }`}
      >
        <ul>
          {navItems.map(({ path, title }) => (
            <li key={path} className="text-base text-white py-1">
              <NavLink to={path}>{title}</NavLink>
            </li>
          ))}

          {!currentUser ? (
            <>
              <li className="text-white py-1">
                <Link to="/login">Login</Link>
              </li>
              <li className="text-white py-1">
                <Link to="/sign-up">Sign up</Link>
              </li>
            </>
          ) : (
            <>
              <li className="text-white py-1">
                Hi, {currentUser.displayName}
              </li>
              <li className="text-white py-1">
                <LogoutButton />
              </li>
            </>
          )}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;