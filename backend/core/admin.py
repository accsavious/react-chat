from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from core.models import UserProfile

@admin.register(UserProfile)
class UserProfileAdmin(UserAdmin):
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Profile", {"fields": ("email",)}),
    )