from django.urls import path

from . import views


urlpatterns = [
    path("settings/", views.settings_detail, name="api-settings"),
    path("home/", views.home_data, name="api-home"),
    path("accounts/", views.accounts_list, name="api-accounts"),
    path("accounts/<slug:slug>/", views.account_detail, name="api-account-detail"),
    path("products/", views.products_list, name="api-products"),
    path("products/featured/", views.featured_products, name="api-featured-products"),
    path("products/<slug:slug>/", views.product_detail, name="api-product-detail"),
    path("testimonials/", views.testimonials_list, name="api-testimonials"),
]
