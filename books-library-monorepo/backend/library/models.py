from django.db import models

class Favorite(models.Model):
    work_id = models.CharField(max_length=64, db_index=True)  # e.g., OL45883W
    title = models.CharField(max_length=255)
    authors = models.CharField(max_length=255, blank=True)    # comma-separated
    cover_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.work_id})"
