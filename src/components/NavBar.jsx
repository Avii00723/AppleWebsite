import React from 'react'
import {Navlinks} from "../constants/index.js";

const NavBar = () => {
    return (
       <header className="App-header">
           <nav className="App-nav">
               <img src="./logo.svg" alt="Apple logo" />
               <ul>
                   {Navlinks.map((link)=> (
                       <li key={link.label}>
                           <a href={link.link}>{link.label}</a>
                       </li>
                   ))}
               </ul>
           </nav>
       </header>
    )
}
export default NavBar
