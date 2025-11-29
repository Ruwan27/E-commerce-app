"use client";
import { textLimit } from "@/libs/textlimit";
import { Modal } from "@mui/material";
import React, { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";

interface IShoppingCart {
  open: boolean;
  handleClose: () => void;
}

const ShoppingCart: React.FC<IShoppingCart> = ({ open, handleClose }) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      className=" flex flex-col items-center justify-center"
    >
      <div className=" relative w-[90%] h-[85%] md:w-[80%] py-5 px-7 backdrop-blur-sm bg-white/70 outline-none rounded-lg">
        {/* close button */}
        <div
          onClick={handleClose}
          className=" absolute top-3 right-[10px] w-fit h-fit p-1 rounded-full bg-gray-500 hover:bg-gray-400 cursor-pointer"
        >
          <AiOutlineClose className=" text-gray-200" />
        </div>
        {/* content */}
        <div className=" w-full h-full pt-5 overflow-y-auto lg:overflow-y-hidden grid grid-cols-1 lg:grid-cols-[65%_35%]">
          {/* left */}
          <div className=" w-full pr-5 lg:h-full lg:overflow-y-auto">
            <CartItem productQuantityLimit={10} />
            <CartItem productQuantityLimit={12} />
            <CartItem productQuantityLimit={14} />
            <CartItem productQuantityLimit={20} />
          </div>
          {/* right */}
          <div>right</div>
        </div>
      </div>
    </Modal>
  );
};

export default ShoppingCart;

interface ICartItem {
  productQuantityLimit: number;
}
const CartItem: React.FC<ICartItem> = ({ productQuantityLimit }) => {
  const [quantity, setQuantity] = useState(1);

  // increase quantity
  const increaseQuantity = () => {
    setQuantity((pre) => {
      let temp = pre;
      temp = temp + 1;
      if (temp <= productQuantityLimit) {
        return temp;
      } else {
        return 1;
      }
    });
  };

  // decrease quantity
  const decreaseQuantity = () => {
    setQuantity((pre) => {
      let temp = pre;
      temp = temp - 1;
      if (temp >= 1) {
        return temp;
      } else return 1;
    });
  };
  return (
    <div className=" w-full h-[170px] mb-4 drop-shadow-ui-shadow bg-gray-200 rounded-md grid grid-cols-[30%_70%]">
      {/* image */}
      <div className=" bg-[url('/assets/images/home_image.jpg')] bg-cover bg-no-repeat bg-top" />
      {/* details */}
      <div className=" w-full h-full py-2 px-4 flex flex-col justify-between">
        {/* top section */}
        <div>
          <h3 className=" text-gray-950 text-lg font-bold leading-[22px]">
            {textLimit(
              "Standard Straight Jean Standard Straight Jean Standard Straight Jean",
              42
            )}{" "}
          </h3>
          <h4 className=" mt-[7px] text-gray-950 text-sm">
            Boston Blue Black29W x 29L
          </h4>
          <p className=" text-gray-950 font-semibold">
            <span className=" text-gray-600 line-through">$119.00 CAD</span>{" "}
            <span>$83.30 CAD</span>
          </p>
        </div>
        {/* botton section */}
        <div className=" w-full flex items-center justify-between">
          {/* left side */}
          <div className=" flex items-center">
            <p className=" text-gray-950 font-[500] mr-4">Quantity</p>
            <button
              onClick={decreaseQuantity}
              className=" text-gray-950 px-3 bg-gray-300 hover:bg-gray-400 rounded-md font-semibold"
            >
              -
            </button>
            <p className=" text-gray-950 font-semibold px-3">{quantity}</p>
            <button
              onClick={increaseQuantity}
              className=" text-gray-950 px-3 bg-gray-300 hover:bg-gray-400 rounded-md font-semibold"
            >
              +
            </button>
          </div>
          {/* right side */}
          <button className=" text-gray-950">Remove</button>
        </div>
      </div>
    </div>
  );
};
