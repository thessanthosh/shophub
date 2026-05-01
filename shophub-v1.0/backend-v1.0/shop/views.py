from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product
from .serializers import ProductSerializer
from django.http import HttpResponse

from django.contrib.auth.hashers import make_password, check_password
from django.db import connection

# Author: Santhosh
# Release: v1.0
# Build: shophub-backend-300420262240

# =========================
# PRODUCTS
# =========================
@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_product_by_id(request, id):
    try:
        product = Product.objects.get(id=id)
        serializer = ProductSerializer(product)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)


def home(request):
    return HttpResponse("API is working")


# =========================
# SIGNUP
# =========================
@api_view(['POST'])
def signup(request):
    email = request.data.get('email')
    password = request.data.get('password')

    if not email or not password:
        return Response({"error": "Email and password required"}, status=400)

    hashed_password = make_password(password)

    try:
        with connection.cursor() as cursor:
            cursor.execute(
                "INSERT INTO users (email, password) VALUES (%s, %s)",
                [email, hashed_password]
            )
        return Response({"message": "User created successfully"})
    except:
        return Response({"error": "Email already exists"}, status=400)


# =========================
# LOGIN
# =========================
@api_view(['POST'])
def login(request):
    email = request.data.get('email')
    password = request.data.get('password')

    with connection.cursor() as cursor:
        cursor.execute(
            "SELECT id, password FROM users WHERE email = %s",
            [email]
        )
        user = cursor.fetchone()

    if not user:
        return Response({"error": "User not found"}, status=404)

    user_id, hashed_password = user

    if not check_password(password, hashed_password):
        return Response({"error": "Invalid password"}, status=400)

    return Response({
        "message": "Login successful",
        "user": {
            "id": user_id,
            "email": email
        }
    })