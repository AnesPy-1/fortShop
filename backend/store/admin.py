from django.contrib import admin
from django.utils.html import format_html

from .models import Account, AccountImage, Product, ProductVariant, ProductVariantPrice, SiteSettings, Testimonial


class AccountImageInline(admin.TabularInline):
    model = AccountImage
    extra = 1
    fields = ("image", "alt_text", "sort_order")


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1
    fields = ("title", "price", "discount_price")


class ProductVariantPriceInline(admin.TabularInline):
    model = ProductVariantPrice
    extra = 1
    fields = ("price", "discount_price", "is_active")


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    fieldsets = (
        (
            "اطلاعات اصلی",
            {
                "fields": (
                    "site_name",
                    "site_description",
                    "logo",
                    "favicon",
                )
            },
        ),
        (
            "لینک‌ها",
            {
                "fields": (
                    "support_telegram_username",
                    "footer_telegram_channel_url",
                    "testimonials_channel_url",
                )
            },
        ),
        (
            "فوتر",
            {
                "fields": (
                    "footer_credit_text",
                    "footer_credit_telegram_username",
                )
            },
        ),
    )

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "status",
        "price",
        "original_price",
        "skins_count",
        "vbucks_count",
        "stw",
        "guarantee",
        "telegram_post_link",
    )
    list_filter = ("status", "stw", "guarantee", "email_change")
    search_fields = ("title", "slug", "description")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [AccountImageInline]

    @admin.display(description="لینک خرید")
    def telegram_post_link(self, obj: Account):
        if not obj.telegram_post_url:
            return "-"
        return format_html('<a href="{}" target="_blank">باز کردن</a>', obj.telegram_post_url)


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("customer_name", "date", "is_published")
    list_filter = ("is_published", "date")
    search_fields = ("customer_name", "text")


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("title", "base_price", "discount_price", "is_active", "telegram_post_link")
    list_filter = ("is_active",)
    search_fields = ("title", "slug", "description")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [ProductVariantInline]
    fieldsets = (
        (
            "اطلاعات محصول",
            {
                "fields": (
                    "title",
                    "slug",
                    "image",
                    "description",
                    "is_active",
                )
            },
        ),
        (
            "قیمت مستقیم",
            {
                "fields": (
                    "base_price",
                    "discount_price",
                )
            },
        ),
        (
            "خرید",
            {
                "fields": (
                    "telegram_post_url",
                )
            },
        ),
    )

    @admin.display(description="لینک خرید")
    def telegram_post_link(self, obj: Product):
        if not obj.telegram_post_url:
            return "-"
        return format_html('<a href="{}" target="_blank">باز کردن</a>', obj.telegram_post_url)


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
    list_display = ("title", "product", "price", "discount_price")
    list_filter = ("product",)
    search_fields = ("title", "product__title")
    inlines = [ProductVariantPriceInline]


@admin.register(ProductVariantPrice)
class ProductVariantPriceAdmin(admin.ModelAdmin):
    list_display = ("variant", "price", "discount_price", "is_active")
    list_filter = ("is_active", "variant__product")
    search_fields = ("variant__title", "variant__product__title")
