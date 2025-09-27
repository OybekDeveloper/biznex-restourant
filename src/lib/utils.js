import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function scrollToCategory(categoryId, isMobile = false) {
  const elementId = isMobile ? `mobile-${categoryId}` : categoryId
  const element = document.getElementById(elementId)
  
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start',
      inline: 'nearest'
    })
  }
}