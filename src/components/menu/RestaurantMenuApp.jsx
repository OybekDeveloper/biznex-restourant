"use client";
import React, { useState, useEffect } from "react";
import CategoryGrid from "./CategoryGrid";
import ProductList from "./ProductList";
import ProductModal from "./ProductModal";
import CartPage from "./CartPage";
import { restaurantInfo, categories, menuItems } from "@/lib/menuData";

const RestaurantMenuApp = () => {
  const [currentView, setCurrentView] = useState("categories");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [cart, setCart] = useState([]);

  // localStorage dan olish
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // localStorage ga yozish
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentView("products");
  };

  const handleBackToCategories = () => {
    setCurrentView("categories");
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

  // ✅ Add to cart (barcha product ma'lumot bilan)
  const handleAddToCart = (item, count = 1) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + count }
            : cartItem
        );
      } else {
        return [...prev, { ...item, quantity: count }];
      }
    });
  };

  // ✅ Remove item
  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ Clear cart
  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <>
      {currentView === "categories" && (
        <CategoryGrid
          restaurantInfo={restaurantInfo}
          categories={categories}
          onCategorySelect={handleCategorySelect}
        />
      )}

      {currentView === "products" && (
        <ProductList
          selectedCategory={selectedCategory}
          products={getCurrentProducts()}
          onBackToCategories={handleBackToCategories}
          onProductSelect={handleProductSelect}
          onAddToCart={handleAddToCart}
          cart={cart}
        />
      )}

      {currentView === "cart" && (
        <CartPage
          cart={cart}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onBack={() => setCurrentView("categories")}
        />
      )}

      <ProductModal
        item={selectedItem}
        onClose={handleCloseModal}
        onAdd={handleAddToCart}
      />
      {cart?.length > 0 && (
        <div className="fixed bottom-0 right-0 w-full">
          <div className="max-w-md mx-auto flex justify-end items-end">
            <button
              onClick={() => setCurrentView("cart")}
              className="w-11/12 mx-auto mb-4 bg-green-600 text-white px-5 py-3 rounded-full shadow-lg"
            >
              Savatda ({cart?.length})
            </button>
          </div>
        </div>
      )}
      {/* Cart button */}
    </>
  );
};

export default RestaurantMenuApp;
