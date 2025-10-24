from django.urls import path
from . import views

urlpatterns = [
    path('search/', views.search, name='search'),
    path('favorites/', views.favorites, name='favorites'),
    path('favorites/<int:pk>/', views.delete_favorite, name='favorite-delete'),
]
