"use client"
import React, { useState } from 'react';
import CategoryGrid from './CategoryGrid';
import ProductList from './ProductList';
import ProductModal from './ProductModal';
import { restaurantInfo, categories, menuItems } from '@/lib/menuData';

const RestaurantMenuApp = () => {
  const [currentView, setCurrentView] = useState('categories');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentView('products');
  };

  const handleBackToCategories = () => {
    setCurrentView('categories');
    setSelectedCategory(null);
    setSelectedItem(null);
  };

  const handleProductSelect = (item) => {
    setSelectedItem(item);
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  const getCurrentProducts = () => {
    return selectedCategory ? menuItems[selectedCategory.id] || [] : [];
  };

  return (
    <>
      {currentView === 'categories' ? (
        <CategoryGrid
          restaurantInfo={restaurantInfo}
          categories={categories}
          onCategorySelect={handleCategorySelect}
        />
      ) : (
        <ProductList
          selectedCategory={selectedCategory}
          products={getCurrentProducts()}
          onBackToCategories={handleBackToCategories}
          onProductSelect={handleProductSelect}
        />
      )}
      
      <ProductModal
        item={selectedItem}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default RestaurantMenuApp;