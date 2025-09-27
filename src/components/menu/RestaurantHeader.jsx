import React from 'react';
import { Star, Clock, Users } from 'lucide-react';
import Image from 'next/image';

const RestaurantHeader = ({ restaurantInfo }) => {
  return (
    <div className="bg-white shadow-sm sticky top-0 z-10">
      <div className="px-4 py-2">
        <div className="text-center flex justify-center items-center gap-2">
          <div className="text-3xl mb-2 bg-green-600 rounded-full relative w-10 h-10">
            <Image src="/vercel.svg" alt="logo" fill className='p-2'/>
          </div>
          <h1 className="text-xl font-bold text-gray-800">{"Biznex"}</h1>
        </div>
      </div>
    </div>
  );
};

export default RestaurantHeader;