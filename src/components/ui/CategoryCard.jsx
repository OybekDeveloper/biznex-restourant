import Image from 'next/image';
import React from 'react';

const CategoryCard = ({ category, onClick }) => {
  return (
    <div
      onClick={() => onClick(category)}
      className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="relative">
        <div className='relative w-full h-28'>
          <Image
            src={category.image ? category.image : "/placeholder.svg"}
            alt={category.name}
            fill
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="p-3 bg-gray-50">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-black text-sm">{category.name}</h3>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;