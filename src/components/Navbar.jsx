import {Link} from 'react-router-dom'
import { useState } from 'react';
import React from 'react'

function Navbar(){

    const [isOpen, setIsOpen] = useState(false);

    return(
    <header class='container flex bg-gray-900 bg-cover h-15 justify-between font-switzer sticky z-50'>
 {/*Logo*/}
   <Link >
   <div class='logo absoulte flex flex-col mt-4 items-center'>
        <img src='/assets/logo/Croma-logo.svg' alt='text' class='w-35'></img>
    </div>
    </Link>
{/*Hamburger*/}
        <button class='hamburger absoulte flex flex-row items-center space-y-0.5' 
        onClick={() => setIsOpen(!isOpen)}><img src='/assets/icon/preferences.ico' alt='hamburger' class='w-5 h-5'></img>Menu
        </button>

{/*SearchBar*/} 
        <div class='search-container'>
            <div class='flex flex-row mt-3 bg-white w-84 h-10 border rounded overflow-hidden items-center'>
            <input 
                type='text'
                placeholder='what are you looking for?'
                class='flex-1 px-2 py-2 text-gray-600 outline-none'>
            </input>
            <button class='absoulte right-4'>
                <img src='/assets/icon/magnifying-glass.ico' alt='searchglass' class='w-5 h-5'></img>
            </button>
            </div> 
         </div>    
{/*Location*/} 
             <button class='location flex flex-row absoulte items-center text-white'>
            <img src='/assets/icon/placeholder.ico' alt='pin' class='w-5 h-5'></img>
             Goa-000019
            </button>
{/*User*/}
        <button class='user flex flex-row items-center'>
        <img src='/assets/icon/user.ico' alt='user' class='w-5 h-5'></img>
        User
        </button>

{/*Cart*/}
        <button class='cart flex flex-row items-center'>
        <img type='cart-icon' src='/assets/icon/shopping-bag.ico' alt='cart' class='w-7 h-7'></img>
        Cart
        </button>
    </header>
    );
}

export default Navbar;