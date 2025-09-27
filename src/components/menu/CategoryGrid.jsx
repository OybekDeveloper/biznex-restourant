import React from 'react';
import RestaurantHeader from './RestaurantHeader';
import CategoryCard from '../ui/CategoryCard';

const CategoryGrid = ({ restaurantInfo, categories, onCategorySelect }) => {
  return (
    <div className="max-w-md mx-auto overflow-y-scroll min-h-screen bg-gray-50">
      <RestaurantHeader restaurantInfo={restaurantInfo} />
      
      <div className="px-4 py-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Marhamat, bo'limni tanlang 👇
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onClick={onCategorySelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;