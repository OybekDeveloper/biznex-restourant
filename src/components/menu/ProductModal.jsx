"use client";
import React, { useEffect, useRef } from "react";
import { ArrowLeft, Star, Clock, Heart } from "lucide-react";
import { gsap } from "gsap";

const ProductModal = ({ item, onClose }) => {
  const modalRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (item) {
      // ochilganda animatsiya
      gsap.fromTo(
        modalRef.current,
        { y: "100%" },
        { y: 0, duration: 0.4, ease: "power3.out" }
      );
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power1.out" }
      );
    }
  }, [item]);

  const handleClose = () => {
    // yopilganda animatsiya
    gsap.to(modalRef.current, {
      y: "100%",
      duration: 0.4,
      ease: "power3.in",
      onComplete: onClose,
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power1.in",
    });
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
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover"
          />
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 bg-white bg-opacity-90 text-gray-600 p-2 rounded-full hover:bg-opacity-100 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[calc(85vh-12rem)] overflow-y-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {item.name}
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            {item.description}
          </p>
          <p className="text-green-600 mb-6 leading-relaxed text-xl font-bold">
            {item.price} so'm
          </p>
          {/* {item.ingredients && item.ingredients.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Ingredients</h4>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
