from django.urls import path
from .views import get_products, get_product_by_id, home
from .views import signup, login
urlpatterns = [
    path('', home),
    path('products/', get_products),
    path('products/<int:id>/', get_product_by_id),

    # 🔐 AUTH
    path('auth/signup/', signup),
    path('auth/login/', login),
]