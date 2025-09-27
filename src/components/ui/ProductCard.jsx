import Image from 'next/image';
import React from 'react';
import { Button } from './button';
import { Plus } from 'lucide-react';

const ProductCard = ({ item, onClick }) => {
  return (
    <div
      onClick={() => onClick(item)}
      className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="w-full h-24 overflow-hidden relative rounded-t-xl">
        <Image
          src={item.image}
          fill
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 p-3">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-gray-800 text-base">{item.name}</h3>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex justify-between items-center w-full gap-3">
            <span className="text-lg font-bold text-green-600">${item.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;