"use client";
import React from "react";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

const CartPage = ({ cart, onRemoveItem, onClearCart, onBack }) => {
  if (!cart || cart.length === 0) {
    return (
      <>
        <div className="max-w-md mx-auto bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-4">
            <button
              onClick={onBack}
              className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-gray-800">
                Savatcha
              </h1>
            </div>
          </div>
        </div>
        <div className="bg-white max-w-md mx-auto min-h-screen flex flex-col items-center justify-center text-gray-500">
          <p className="mb-4">Savatchangiz bo'sh!</p>
          <Button onClick={onBack} className="bg-green-600 hover:bg-green-500 text-white">
            Menuga qaytish
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="max-w-md mx-auto bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-4">
          <button
            onClick={onBack}
            className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-gray-800">
              Savatcha
            </h1>
          </div>
        </div>
      </div>
      <div className="max-w-md mx-auto min-h-screen bg-gray-50 p-4">
        {/* Items */}
        <div className="flex flex-col gap-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white rounded-lg shadow-sm p-3 gap-4"
            >
              <div className="w-16 h-16 rounded-md  relative overflow-hidden">
                <Image
                  fill
                  src={item.image}
                  alt={item.name}
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-gray-600">{item.quantity} x {item?.price} so'm</p>
              </div>
              <Button
                onClick={() => onRemoveItem(item.id)}
                className="bg-red-500 hover:bg-red-400 text-white rounded-lg px-3 py-1"
              >
                O'chirish
              </Button>
            </div>
          ))}
        </div>

        {/* Clear button */}
        <Button
          onClick={onClearCart}
          className="w-full h-10 mt-6 bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl"
        >
          Savatni tozalash
        </Button>
      </div>
    </>
  );
};

export default CartPage;
