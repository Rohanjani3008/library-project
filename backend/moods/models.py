from django.db import models
from django.conf import settings


class Mood(models.Model):
    name = models.CharField(max_length=50, unique=True)
    icon = models.CharField(max_length=50, blank=True)
    description = models.CharField(max_length=200, blank=True)
    color = models.CharField(max_length=30, blank=True, default='#D5851F')

    class Meta:
        ordering = ['id']

    def __str__(self):
        return self.name


class MoodHistory(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='mood_histories'
    )
    mood = models.ForeignKey(
        Mood,
        on_delete=models.CASCADE,
        related_name='histories'
    )
    date = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return f"{self.user.username} - {self.mood.name} ({self.date.strftime('%Y-%m-%d %H:%M')})"
