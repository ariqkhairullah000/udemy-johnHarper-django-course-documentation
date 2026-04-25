from django.urls import path
from . import views

urlpatterns = [
    path('', views.dashboard, name='dashboard'),
    path('detail/<int:id>/', views.detail, name='detail')
]