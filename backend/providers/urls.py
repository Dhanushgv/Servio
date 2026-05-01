from django.urls import path
from .views import (
    ProviderListView, ProviderProfileView,
    ProviderEarningsView,
    AdminProviderListView, AdminProviderApproveView,
)

urlpatterns = [
    path('',                          ProviderListView.as_view()),         # GET  /api/providers/
    path('me/',                       ProviderProfileView.as_view()),      # GET/POST/PATCH /api/providers/me/
    path('earnings/',                 ProviderEarningsView.as_view()),     # GET  /api/providers/earnings/
    path('admin/',                    AdminProviderListView.as_view()),     # GET  /api/providers/admin/
    path('admin/<int:pk>/approve/',   AdminProviderApproveView.as_view()), # PATCH /api/providers/admin/<id>/approve/
]
