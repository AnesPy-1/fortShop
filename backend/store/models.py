from __future__ import annotations

from decimal import Decimal

from django.core.validators import RegexValidator
from django.db import models
from django.utils.text import slugify


telegram_username_validator = RegexValidator(
    regex=r"^[A-Za-z0-9_]{5,32}$",
    message="آیدی تلگرام را بدون @ و فقط با حروف، عدد یا _ وارد کنید.",
)


def normalize_telegram_username(value: str) -> str:
    return value.strip().lstrip("@")


def site_upload_to(instance: models.Model, filename: str) -> str:
    return f"site/{filename}"


def account_cover_upload_to(instance: "Account", filename: str) -> str:
    slug = instance.slug or slugify(instance.title)
    return f"accounts/{slug}/cover/{filename}"


def account_gallery_upload_to(instance: "AccountImage", filename: str) -> str:
    slug = instance.account.slug or slugify(instance.account.title)
    return f"accounts/{slug}/gallery/{filename}"


def testimonial_upload_to(instance: "Testimonial", filename: str) -> str:
    return f"testimonials/{filename}"


def product_upload_to(instance: "Product", filename: str) -> str:
    slug = instance.slug or slugify(instance.title)
    return f"products/{slug}/{filename}"


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField("تاریخ ایجاد", auto_now_add=True)
    updated_at = models.DateTimeField("آخرین بروزرسانی", auto_now=True)

    class Meta:
        abstract = True


class SiteSettings(TimeStampedModel):
    id = models.PositiveSmallIntegerField(primary_key=True, default=1, editable=False)
    site_name = models.CharField("نام سایت", max_length=120)
    site_description = models.CharField("توضیحات سایت", max_length=255, blank=True)
    favicon = models.ImageField("فاوآیکون", upload_to=site_upload_to, blank=True, null=True)
    logo = models.ImageField("لوگو", upload_to=site_upload_to, blank=True, null=True)
    support_telegram_username = models.CharField(
        "آیدی پشتیبانی تلگرام",
        max_length=32,
        validators=[telegram_username_validator],
        help_text="بدون @",
    )
    footer_telegram_channel_url = models.URLField("لینک چنل تلگرام برای فوتر", blank=True)
    testimonials_channel_url = models.URLField("لینک چنل رضایت مشتری‌ها", blank=True)
    footer_credit_text = models.CharField("متن تگ پایین سایت", max_length=120, default="made with ❤️ by")
    footer_credit_telegram_username = models.CharField(
        "آیدی تلگرام سازنده",
        max_length=32,
        default="AnesPy",
        validators=[telegram_username_validator],
        help_text="بدون @",
    )

    class Meta:
        verbose_name = "تنظیمات سایت"
        verbose_name_plural = "تنظیمات سایت"

    def save(self, *args, **kwargs):
        self.pk = 1
        self.support_telegram_username = normalize_telegram_username(self.support_telegram_username)
        self.footer_credit_telegram_username = normalize_telegram_username(self.footer_credit_telegram_username)
        super().save(*args, **kwargs)

    @property
    def support_telegram_link(self) -> str:
        if not self.support_telegram_username:
            return ""
        return f"https://t.me/{self.support_telegram_username}"

    @property
    def footer_credit_telegram_link(self) -> str:
        if not self.footer_credit_telegram_username:
            return ""
        return f"https://t.me/{self.footer_credit_telegram_username}"

    def __str__(self) -> str:
        return self.site_name


class AccountStatus(models.TextChoices):
    AVAILABLE = "available", "موجود"
    RESERVED = "reserved", "رزرو شده"
    SOLD = "sold", "ناموجود"


class GuaranteeType(models.TextChoices):
    LIFETIME = "lifetime", "مادام العمر"
    UNTIL_EMAIL_CHANGE = "until_email_change", "تا تغییر ایمیل"
    CUSTOM = "custom", "سفارشی"


class AccountQuerySet(models.QuerySet):
    def available(self):
        return self.filter(status=AccountStatus.AVAILABLE)


class Account(TimeStampedModel):
    title = models.CharField("عنوان", max_length=180)
    slug = models.SlugField("اسلاگ", max_length=200, unique=True)
    description = models.TextField("توضیحات")
    cover_image = models.ImageField("عکس کاور", upload_to=account_cover_upload_to)
    status = models.CharField("وضعیت", max_length=20, choices=AccountStatus.choices, default=AccountStatus.AVAILABLE)
    skins_count = models.PositiveIntegerField("تعداد اسکین", default=0)
    vbucks_count = models.PositiveIntegerField("تعداد ویباکس", default=0)
    stw = models.BooleanField("Save the World", default=False)
    stw_type = models.CharField("نوع سیو د ورلد", max_length=120, blank=True)
    email_change = models.BooleanField("تغییر ایمیل", default=False)
    guarantee = models.BooleanField("ضمانت دارد", default=False)
    guarantee_type = models.CharField(
        "نوع ضمانت",
        max_length=32,
        choices=GuaranteeType.choices,
        blank=True,
    )
    price = models.DecimalField("قیمت با تخفیف", max_digits=14, decimal_places=0, default=Decimal("0"))
    original_price = models.DecimalField(
        "قیمت اصلی",
        max_digits=14,
        decimal_places=0,
        blank=True,
        null=True,
    )
    telegram_post_url = models.URLField(
        "لینک پست تلگرام برای خرید",
        blank=True,
        help_text="لینک پست این اکانت روی چنل",
    )

    objects = AccountQuerySet.as_manager()

    class Meta:
        verbose_name = "اکانت"
        verbose_name_plural = "اکانت‌ها"
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["status"]),
        ]

    def save(self, *args, **kwargs):
        self.slug = slugify(self.slug or self.title)
        if self.original_price is not None and self.original_price < self.price:
            self.original_price, self.price = self.price, self.original_price
        super().save(*args, **kwargs)

    @property
    def gallery_images(self):
        return self.images.all()

    def related_accounts(self):
        return self.__class__.objects.exclude(pk=self.pk)

    def __str__(self) -> str:
        return self.title


class AccountImage(TimeStampedModel):
    account = models.ForeignKey(Account, on_delete=models.CASCADE, related_name="images", verbose_name="اکانت")
    image = models.ImageField("عکس", upload_to=account_gallery_upload_to)
    alt_text = models.CharField("متن جایگزین", max_length=120, blank=True)
    sort_order = models.PositiveIntegerField("ترتیب", default=0)

    class Meta:
        verbose_name = "عکس اکانت"
        verbose_name_plural = "عکس‌های اکانت"
        ordering = ["sort_order", "id"]

    def __str__(self) -> str:
        return f"{self.account.title} - {self.sort_order}"


class Testimonial(TimeStampedModel):
    customer_name = models.CharField("نام مشتری", max_length=120)
    text = models.TextField("متن")
    screenshot = models.ImageField("اسکرین‌شات", upload_to=testimonial_upload_to, blank=True, null=True)
    date = models.DateField("تاریخ", blank=True, null=True)
    telegram_link = models.URLField("لینک تلگرام", blank=True)
    is_published = models.BooleanField("منتشر شده", default=True)

    class Meta:
        verbose_name = "رضایت مشتری"
        verbose_name_plural = "رضایت مشتری‌ها"
        ordering = ["-date", "-created_at"]

    def __str__(self) -> str:
        return self.customer_name


class Product(TimeStampedModel):
    title = models.CharField("عنوان", max_length=180)
    slug = models.SlugField("اسلاگ", max_length=200, unique=True)
    image = models.ImageField("تصویر محصول", upload_to=product_upload_to)
    description = models.TextField("توضیحات")
    base_price = models.DecimalField("قیمت اصلی", max_digits=14, decimal_places=0, blank=True, null=True)
    discount_price = models.DecimalField("قیمت با تخفیف", max_digits=14, decimal_places=0, blank=True, null=True)
    telegram_post_url = models.URLField("لینک پست تلگرام")
    is_active = models.BooleanField("فعال", default=True)

    class Meta:
        verbose_name = "محصول مجازی"
        verbose_name_plural = "محصولات مجازی"
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["is_active"]),
        ]

    def save(self, *args, **kwargs):
        self.slug = slugify(self.slug or self.title)
        if self.base_price is not None and self.discount_price is not None and self.discount_price > self.base_price:
            self.base_price, self.discount_price = self.discount_price, self.base_price
        super().save(*args, **kwargs)

    @property
    def final_price(self) -> Decimal | None:
        return self.discount_price if self.discount_price is not None else self.base_price

    @property
    def has_direct_discount(self) -> bool:
        return self.base_price is not None and self.discount_price is not None and self.discount_price < self.base_price

    def __str__(self) -> str:
        return self.title


class ProductVariant(TimeStampedModel):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="variants", verbose_name="محصول")
    title = models.CharField("عنوان", max_length=120)
    price = models.DecimalField("قیمت گزینه", max_digits=14, decimal_places=0, blank=True, null=True)
    discount_price = models.DecimalField("قیمت با تخفیف گزینه", max_digits=14, decimal_places=0, blank=True, null=True)

    class Meta:
        verbose_name = "تنوع محصول"
        verbose_name_plural = "تنوع‌های محصول"
        ordering = ["id"]

    def save(self, *args, **kwargs):
        if self.price is not None and self.discount_price is not None and self.discount_price > self.price:
            self.price, self.discount_price = self.discount_price, self.price
        super().save(*args, **kwargs)

    @property
    def final_price(self) -> Decimal | None:
        return self.discount_price if self.discount_price is not None else self.price

    @property
    def has_discount(self) -> bool:
        return self.price is not None and self.discount_price is not None and self.discount_price < self.price

    def __str__(self) -> str:
        return f"{self.product.title} - {self.title}"


class ProductVariantPrice(TimeStampedModel):
    variant = models.ForeignKey(ProductVariant, on_delete=models.CASCADE, related_name="prices", verbose_name="تنوع")
    price = models.DecimalField("قیمت", max_digits=14, decimal_places=0, blank=True, null=True)
    discount_price = models.DecimalField("قیمت با تخفیف", max_digits=14, decimal_places=0, blank=True, null=True)
    is_active = models.BooleanField("فعال", default=True)

    class Meta:
        verbose_name = "قیمت تنوع محصول"
        verbose_name_plural = "قیمت‌های تنوع محصول"
        ordering = ["id"]
        indexes = [
            models.Index(fields=["is_active"]),
        ]

    def save(self, *args, **kwargs):
        if self.price is not None and self.discount_price is not None and self.discount_price > self.price:
            self.price, self.discount_price = self.discount_price, self.price
        super().save(*args, **kwargs)

    @property
    def final_price(self) -> Decimal | None:
        return self.discount_price if self.discount_price is not None else self.price

    @property
    def has_discount(self) -> bool:
        return self.price is not None and self.discount_price is not None and self.discount_price < self.price

    def __str__(self) -> str:
        return f"{self.variant} - {self.final_price}"
