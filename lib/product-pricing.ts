import type { Product, ProductVariant, ProductVariantPrice } from './types';
import { formatPrice } from './data';

export function getPrimaryVariantPrice(variant: ProductVariant | null): ProductVariantPrice | null {
  if (!variant) return null;
  if (variant.price) return variant.price;
  return variant.prices[0] ?? null;
}

export function getProductPriceLabel(product: Product): string {
  if (product.displayPrice == null) {
    return 'قیمت نامشخص';
  }

  const prefix = product.pricePrefix ? `${product.pricePrefix} ` : '';
  return `${prefix}${formatPrice(product.displayPrice)} تومان`;
}

export function getProductOriginalPrice(product: Product): number | null {
  if (product.hasDiscount && product.basePrice != null) {
    return product.basePrice;
  }

  return null;
}

export function getVariantSavingsPercentage(price: ProductVariantPrice | null): number | null {
  if (!price?.hasDiscount) {
    return null;
  }

  return price.discountPercentage;
}

export function getVariantPriceLabel(price: ProductVariantPrice | null): string {
  if (!price) {
    return 'قیمت نامشخص';
  }

  return `${formatPrice(price.finalPrice)} تومان`;
}
