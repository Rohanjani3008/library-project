from rest_framework import serializers
from .models import Mood, MoodHistory


class MoodSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mood
        fields = ['id', 'name', 'icon', 'description', 'color']


class MoodHistorySerializer(serializers.ModelSerializer):
    mood_name = serializers.CharField(source='mood.name', read_only=True)
    mood_icon = serializers.CharField(source='mood.icon', read_only=True)

    class Meta:
        model = MoodHistory
        fields = ['id', 'user', 'mood', 'mood_name', 'mood_icon', 'date']
