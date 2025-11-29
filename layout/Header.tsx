"use client";

import Image from "next/image";
import { MdMenu } from "react-icons/md";
import MobileMenu from "./MobileMenu";
import { useState } from "react";
import {
  AiOutlineSearch,
  AiOutlineShoppingCart,
  AiOutlineUser,
} from "react-icons/ai";
import { LuSearch } from "react-icons/lu";
import ShoppingCart from "@/components/ShoppingCart";
// import Ads from "./Ads";

// desktop menu items
const desktopMenu = [
  {
    title: "New",
    link: "",
  },
  {
    title: "Women",
    link: "",
  },
  {
    title: "Men",
    link: "",
  },
  {
    title: "Underwear",
    link: "",
  },
  {
    title: "Gifts",
    link: "",
  },
  {
    title: "Essentials",
    link: "",
  },
  {
    title: "Sale",
    link: "",
  },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shoppingCartOpen, setShoppingCartOpen] = useState(false);
  const [selectSearch, setSelectSearch] = useState(false);

  // open the mobile menu
  const openMenu = () => setMenuOpen(true);
  // close the mobile menu
  const closeMenu = () => setMenuOpen(false);

  // open the shopping cart
  const openShoppingCart = () => setShoppingCartOpen(true);
  // close the shopping cart
  const closeShoppingCart = () => setShoppingCartOpen(false);

  return (
    <div className=" sticky z-[200] left-0 top-0 w-full bg-[var(--background-black)]">
      {/* Mobile Menu */}
      <MobileMenu open={menuOpen} handleClose={closeMenu} />
      {/* shopping cart */}
      <ShoppingCart open={shoppingCartOpen} handleClose={closeShoppingCart} />
      {/* <Ads /> */}
      <header className=" w-full p-3 bg-black flex items-center justify-between">
        {/* menu */}
        <MdMenu
          onClick={openMenu}
          className=" text-[27px] cursor-pointer lg:hidden"
        />
        {/* desktop menu */}
        <div className=" hidden ml-4 lg:flex items-center gap-4">
          {desktopMenu.map((menuItem) => (
            <p
              key={menuItem.title}
              className=" text-gray-100 cursor-pointer hover:text-gray-300"
            >
              {menuItem.title}
            </p>
          ))}
        </div>
        {/* logo */}
        <Image
          src="/assets/images/lusso_logo.png"
          alt="logo"
          width={220}
          height={65}
          objectFit="contain"
        />
        {/* right options */}
        <div className=" mr-7 flex items-center gap-7">
          {/* search */}
          {selectSearch && (
            <div className=" w-[250px] flex items-center gap-3 mt-2 px-5 pb-2 border-b border-b-gray-500">
              <LuSearch className=" text-lg text-gray-300" />
              <input
                className=" w-full outline-none bg-transparent text-gray-50 text-sm font-medium"
                placeholder="Search your items"
                onBlur={() => setSelectSearch(false)}
              />
            </div>
          )}
          {!selectSearch && (
            <AiOutlineSearch
              onClick={() => setSelectSearch(true)}
              className=" hidden lg:inline-block text-2xl text-gray-100 cursor-pointer"
            />
          )}
          <AiOutlineUser className="text-2xl text-gray-100 cursor-pointer" />
          {/* shopping cart */}
          <div onClick={openShoppingCart} className=" relative cursor-pointer">
            <AiOutlineShoppingCart className="text-2xl text-gray-100" />
            {/* cart circle */}
            <div className=" absolute -top-[10px] -right-3 w-fit h-fit px-1 text-[10px] font-bold text-black flex flex-col items-center justify-center bg-gray-100 rounded-full">
              5
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
