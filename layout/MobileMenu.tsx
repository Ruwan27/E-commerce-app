"use client";

import Modal from "@mui/material/Modal";
import Image from "next/image";
import { MdClose } from "react-icons/md";
import { LuSearch } from "react-icons/lu";
import { FaGreaterThan } from "react-icons/fa6";
import { useState } from "react";

interface IMobileMenu {
  open: boolean;
  handleClose: () => void;
}

// menu items
const menuItems = ["New", "Women", "Men", "Underwear", "Essentials", "Sale"];

// navigation list
const navigationList = ["Login", "Wishlist", "Store Locator", "Customer Care"];

const MobileMenu: React.FC<IMobileMenu> = ({ open, handleClose }) => {
  const [inSearch, setInSearch] = useState(false);

  // search input click
  const searchInputClick = () => setInSearch(true);

  // click outside of the search input
  const searchOut = () => setInSearch(false);

  return (
    <Modal open={open} onClose={handleClose}>
      <div className=" w-full h-full overflow-y-scroll">
        {/* top section */}
        <div className=" w-full py-7 px-5 bg-black">
          {/* logo and close button */}
          <div className=" w-full flex items-start justify-between">
            {/* logo */}
            <Image
              src="/assets/images/lusso_logo.png"
              alt="logo"
              width={918}
              height={270}
              className=" w-[250px] object-contain"
            />
            {/* close button */}
            <MdClose
              onClick={handleClose}
              className=" text-3xl text-gray-50 hover:text-gray-300 cursor-pointer"
            />
          </div>
          {/* search */}
          <div className=" w-full flex items-center gap-3 mt-5 px-5 pb-2 border-b border-b-gray-500">
            <LuSearch className=" text-lg text-gray-300" />
            <input
              className=" w-full outline-none bg-transparent text-gray-50 text-sm font-medium"
              placeholder="Search your items"
              onClick={searchInputClick}
              onBlur={searchOut}
            />
          </div>
        </div>
        {/* middle section */}
        <div
          className={`${inSearch ? "hidden" : "block"} w-full h-full bg-black`}
        >
          {/* menu items section */}
          {menuItems.map((menu) => (
            <MenuItems key={menu} menuTitle={menu} />
          ))}
          {/* navigation section */}
          <div className=" w-full mt-16 pt-6 border-t-2 border-t-gray-800">
            {navigationList.map((nav) => (
              <NavigationItems key={nav} navigationTitle={nav} />
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default MobileMenu;

/**
 * @param {menu item}
 */
interface IMenuItems {
  menuTitle: string;
}
const MenuItems: React.FC<IMenuItems> = ({ menuTitle }) => {
  return (
    <div className=" w-full py-3 px-7 hover:bg-gray-900 flex items-center justify-between text-gray-300 border-b border-b-gray-900 cursor-pointer">
      <p>{`${menuTitle}`.toUpperCase()}</p>
      <FaGreaterThan className=" text-lg text-gray-300" />
    </div>
  );
};

/**
 * @param {navigation item}
 */
interface INavigationItems {
  navigationTitle: string;
}
const NavigationItems: React.FC<INavigationItems> = ({ navigationTitle }) => {
  return (
    <div className=" w-full py-3 px-7 hover:bg-gray-900 flex items-center justify-between text-sm text-gray-300 border-b border-b-gray-900 cursor-pointer">
      <p>{navigationTitle}</p>
      <FaGreaterThan className=" text-sm text-gray-300" />
    </div>
  );
};
