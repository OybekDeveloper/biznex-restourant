import React from "react";
import { ArrowLeft } from "lucide-react";
import ProductCard from "../ui/ProductCard";

const ProductList = ({
  selectedCategory,
  products,
  onBackToCategories,
  onProductSelect,
  onAddToCart,
  cart,
}) => {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-4">
          <button
            onClick={onBackToCategories}
            className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-gray-800">
              {selectedCategory.name}
            </h1>
          </div>
        </div>
      </div>

      {/* Products List */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-2 gap-4">
          {products?.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onClick={onProductSelect}
              onAdd={onAddToCart}
              count={cart[item.id] || 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
