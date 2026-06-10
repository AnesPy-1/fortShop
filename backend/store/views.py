from __future__ import annotations

from decimal import Decimal

from django.conf import settings as django_settings
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.db.models import Prefetch

from .models import Account, AccountStatus, Product, ProductVariant, ProductVariantPrice, SiteSettings, Testimonial


def _media_url(request, field) -> str | None:
    if not field:
        return None
    if django_settings.BACKEND_PUBLIC_URL:
        return f"{django_settings.BACKEND_PUBLIC_URL}{field.url}"
    return request.build_absolute_uri(field.url)


def _account_payload(request, account: Account) -> dict:
    gallery_images = [request.build_absolute_uri(image.image.url) for image in account.gallery_images if image.image]

    return {
        "id": str(account.id),
        "slug": account.slug,
        "title": account.title,
        "description": account.description,
        "price": int(account.price),
        "basePrice": int(account.original_price) if account.original_price is not None else None,
        "status": account.status,
        "mainImage": _media_url(request, account.cover_image),
        "gallery": gallery_images,
        "vbucks": account.vbucks_count,
        "skinsCount": account.skins_count,
        "saveTheWorld": account.stw,
        "saveTheWorldType": account.stw_type or None,
        "emailChange": account.email_change,
        "guarantee": account.guarantee,
        "guaranteeType": account.guarantee_type or None,
        "telegramPostUrl": account.telegram_post_url or None,
        "createdAt": account.created_at.isoformat(),
        "updatedAt": account.updated_at.isoformat(),
    }


def _testimonial_payload(request, testimonial: Testimonial) -> dict:
    return {
        "id": str(testimonial.id),
        "customerName": testimonial.customer_name,
        "text": testimonial.text,
        "screenshot": _media_url(request, testimonial.screenshot),
        "date": testimonial.date.isoformat() if testimonial.date else None,
        "telegramLink": testimonial.telegram_link or None,
    }


def _money(value: Decimal | None) -> int | None:
    return int(value) if value is not None else None


def _discount_percentage(base_price: Decimal | None, final_price: Decimal | None) -> int | None:
    if base_price is None or final_price is None or final_price >= base_price or base_price <= 0:
        return None
    return round((1 - (final_price / base_price)) * 100)


def _price_payload(
    *,
    id: str,
    price: Decimal | None,
    discount_price: Decimal | None,
    is_active: bool = True,
) -> dict | None:
    final_price = discount_price if discount_price is not None else price

    if final_price is None:
        return None

    return {
        "id": id,
        "price": _money(price),
        "discountPrice": _money(discount_price),
        "finalPrice": _money(final_price),
        "hasDiscount": price is not None and discount_price is not None and discount_price < price,
        "discountPercentage": _discount_percentage(price, final_price),
        "isActive": is_active,
    }


def _variant_payload(variant: ProductVariant) -> dict:
    direct_price = _price_payload(
        id=str(variant.id),
        price=variant.price,
        discount_price=variant.discount_price,
    )
    extra_prices = [
        payload
        for price in variant.prices.all()
        if price.is_active
        for payload in [
            _price_payload(
                id=str(price.id),
                price=price.price,
                discount_price=price.discount_price,
                is_active=price.is_active,
            )
        ]
        if payload is not None
    ]
    all_prices = ([direct_price] if direct_price else []) + extra_prices
    selected_price = min(all_prices, key=lambda price: price["finalPrice"], default=None)

    return {
        "id": str(variant.id),
        "title": variant.title,
        "basePrice": _money(variant.price),
        "discountPrice": _money(variant.discount_price),
        "finalPrice": _money(variant.final_price),
        "hasDiscount": variant.has_discount,
        "discountPercentage": _discount_percentage(variant.price, variant.final_price),
        "prices": all_prices,
        "price": selected_price,
    }


def _product_payload(request, product: Product) -> dict:
    variants = [_variant_payload(variant) for variant in product.variants.all()]
    variant_final_prices = [
        price_payload["finalPrice"]
        for variant in variants
        for price_payload in variant["prices"]
        if price_payload["finalPrice"] is not None
    ]

    direct_final_price = product.final_price
    lowest_variant_price = min(variant_final_prices) if variant_final_prices else None
    display_price = _money(direct_final_price) if direct_final_price is not None else lowest_variant_price
    price_prefix = "از" if direct_final_price is None and lowest_variant_price is not None else None
    discount_percentage = _discount_percentage(product.base_price, direct_final_price)

    return {
        "id": str(product.id),
        "slug": product.slug,
        "title": product.title,
        "image": _media_url(request, product.image),
        "description": product.description,
        "basePrice": _money(product.base_price),
        "discountPrice": _money(product.discount_price),
        "finalPrice": _money(direct_final_price),
        "lowestPrice": lowest_variant_price,
        "displayPrice": display_price,
        "pricePrefix": price_prefix,
        "hasDiscount": product.has_direct_discount,
        "discountPercentage": discount_percentage,
        "telegramPostUrl": product.telegram_post_url,
        "isActive": product.is_active,
        "variants": variants,
        "createdAt": product.created_at.isoformat(),
        "updatedAt": product.updated_at.isoformat(),
    }


def _settings_payload(request, settings: SiteSettings) -> dict:
    return {
        "siteName": settings.site_name,
        "siteDescription": settings.site_description,
        "favicon": _media_url(request, settings.favicon),
        "logo": _media_url(request, settings.logo),
        "supportTelegramUsername": settings.support_telegram_username,
        "supportTelegramLink": settings.support_telegram_link,
        "footerTelegramChannelUrl": settings.footer_telegram_channel_url or None,
        "testimonialsChannelUrl": settings.testimonials_channel_url or None,
        "footerCreditText": settings.footer_credit_text,
        "footerCreditTelegramUsername": settings.footer_credit_telegram_username,
        "footerCreditTelegramLink": settings.footer_credit_telegram_link,
    }


def _get_settings() -> SiteSettings:
    settings = SiteSettings.objects.first()
    if settings:
        return settings
    return SiteSettings(
        site_name="Axi Store",
        site_description="فروشگاه اکانت Fortnite",
        support_telegram_username="axistore",
        footer_telegram_channel_url="https://t.me/axistore",
        testimonials_channel_url="https://t.me/axistore",
        footer_credit_text="made with ❤️ by",
        footer_credit_telegram_username="AnesPy",
    )


def _products_queryset():
    active_prices = ProductVariantPrice.objects.filter(is_active=True)
    variants = ProductVariant.objects.prefetch_related(Prefetch("prices", queryset=active_prices))
    return Product.objects.filter(is_active=True).prefetch_related(Prefetch("variants", queryset=variants))


def settings_detail(request):
    return JsonResponse({"settings": _settings_payload(request, _get_settings())})


def home_data(request):
    settings = _get_settings()
    accounts = Account.objects.all()
    testimonials = Testimonial.objects.filter(is_published=True)
    products = _products_queryset()[:8]

    statistics = [
        {
            "id": "1",
            "title": "فروش موفق",
            "value": str(accounts.filter(status=AccountStatus.SOLD).count()),
            "suffix": "+",
            "icon": "shopping-cart",
        },
        {
            "id": "2",
            "title": "تعداد اکانت",
            "value": str(accounts.count()),
            "suffix": "+",
            "icon": "users",
        },
        {
            "id": "3",
            "title": "رضایت مشتریان",
            "value": str(testimonials.count()),
            "suffix": "+",
            "icon": "star",
        },
        {
            "id": "4",
            "title": "اکانت فعال",
            "value": str(accounts.filter(status=AccountStatus.AVAILABLE).count()),
            "suffix": "+",
            "icon": "trending-up",
        },
    ]

    return JsonResponse(
        {
            "settings": _settings_payload(request, settings),
            "statistics": statistics,
            "accounts": [_account_payload(request, account) for account in accounts],
            "products": [_product_payload(request, product) for product in products],
        }
    )


def accounts_list(request):
    accounts = Account.objects.all()
    return JsonResponse({"accounts": [_account_payload(request, account) for account in accounts]})


def account_detail(request, slug: str):
    account = get_object_or_404(Account, slug=slug)
    related_accounts = Account.objects.exclude(pk=account.pk)

    return JsonResponse(
        {
            "account": _account_payload(request, account),
            "relatedAccounts": [_account_payload(request, item) for item in related_accounts],
        }
    )


def testimonials_list(request):
    testimonials = Testimonial.objects.filter(is_published=True)
    return JsonResponse(
        {
            "testimonials": [_testimonial_payload(request, testimonial) for testimonial in testimonials]
        }
    )


def products_list(request):
    products = _products_queryset()
    return JsonResponse({"products": [_product_payload(request, product) for product in products]})


def featured_products(request):
    products = _products_queryset()[:8]
    return JsonResponse({"products": [_product_payload(request, product) for product in products]})


def product_detail(request, slug: str):
    product = get_object_or_404(_products_queryset(), slug=slug)
    return JsonResponse({"product": _product_payload(request, product)})
