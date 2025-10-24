from django.contrib import admin
from .models import Favorite
@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    list_display = ('id','title','work_id','created_at')
    search_fields = ('title','work_id')
