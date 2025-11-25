from django.urls import path
from .views import ItemListCreate, ItemDetail

urlpatterns = [
    path('', ItemListCreate.as_view(), name='items-list'),
    path('<str:pk>/', ItemDetail.as_view(), name='item-detail'),
]
