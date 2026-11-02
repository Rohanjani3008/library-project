from django.urls import path
from .views import mood_list, mood_select

urlpatterns = [
    path('', mood_list, name='mood-list'),
    path('select/', mood_select, name='mood-select'),
]
