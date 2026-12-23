from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from core.models import UserProfile

@admin.register(UserProfile)
class UserProfileAdmin(UserAdmin):
    list_display = ("username", "email", "role", "is_staff")
    list_filter = UserAdmin.list_filter + ("role")

    # Edit-user page: append a section for the custom fields
    fieldsets = UserAdmin.fieldsets + (("Profile", {"fields": ("role", "bio")}))

    # Add-user page: let admins pick role at creation
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Profile", {"fields": ("email", "role")}),
    )
