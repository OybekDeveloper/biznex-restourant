"use client";
import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Plus, Minus } from "lucide-react";
import { gsap } from "gsap";
import { Button } from "../ui/button";

const ProductModal = ({ item, onClose, onAdd }) => {
  const modalRef = useRef(null);
  const overlayRef = useRef(null);
  const [count, setCount] = useState(1); // boshlang'ich 1

  useEffect(() => {
    if (item) {
      setCount(1); // har ochilganda 1 ga tushadi
      gsap.fromTo(modalRef.current, { y: "100%" }, { y: 0, duration: 0.4 });
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    }
  }, [item]);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      y: "100%",
      duration: 0.4,
      onComplete: onClose,
    });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
  };

  if (!item) return null;

  return (
    <div className="max-w-md mx-auto fixed inset-0 z-50 flex items-end justify-center">
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white w-full max-h-[85vh] rounded-t-3xl overflow-hidden"
      >
        {/* Header image */}
        <div className="relative">
          <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 bg-white bg-opacity-90 text-gray-600 p-2 rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[calc(85vh-12rem)] overflow-y-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.name}</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
          <p className="text-green-600 mb-6 text-xl font-bold">{item.price} so'm</p>

          <div className="flex w-full">
            {/* Count controls */}
            <div className="flex-2 flex justify-center items-center gap-5 mb-6">
              <Button
                onClick={() => setCount((c) => Math.max(1, c - 1))}
                className="rounded-full w-9 h-9 p-0 text-white bg-red-500 hover:bg-red-400"
              >
                <Minus />
              </Button>
              <span className="text-lg font-semibold text-black">{count}</span>
              <Button
                onClick={() => setCount((c) => c + 1)}
                className="rounded-full w-9 h-9 p-0 text-white bg-green-500 hover:bg-green-400"
              >
                <Plus />
              </Button>
            </div>
            <h1 className="flex-1 text-center">
              👉
            </h1>
            {/* Add to cart */}
            <Button
              onClick={() => {
                onAdd(item, count);
                handleClose();
              }}
              className="flex-2 h-10 bg-green-600 hover:bg-green-500 text-white rounded-xl py-3"
            >
              Savatga
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
