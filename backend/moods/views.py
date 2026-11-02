import random
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from users.models import User
from books.models import Book
from resources.models import Resource, extract_youtube_id
from .models import Mood, MoodHistory
from .serializers import MoodSerializer


@api_view(['GET'])
@permission_classes([AllowAny])
def mood_list(request):
    """
    GET /api/moods/
    Returns list of all available moods.
    """
    moods = Mood.objects.all().order_by('id')
    serializer = MoodSerializer(moods, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([AllowAny])
def mood_select(request):
    """
    POST /api/moods/select/
    Body: { "mood_id": 1 } or { "mood": "Motivated" }
    Saves mood history and returns an auto-queue of mixed books and resources (limit 20).
    """
    mood_id = request.data.get('mood_id')
    mood_name = request.data.get('mood') or request.data.get('mood_name')

    mood = None
    if mood_id:
        try:
            mood = Mood.objects.get(pk=mood_id)
        except Mood.DoesNotExist:
            pass

    if not mood and mood_name:
        mood = Mood.objects.filter(name__iexact=str(mood_name).strip()).first()

    if not mood:
        mood = Mood.objects.first()

    if not mood:
        return Response({'error': 'No moods configured in system.'}, status=status.HTTP_400_BAD_REQUEST)

    # Save to history if user is authenticated or has student account
    user = request.user if request.user and request.user.is_authenticated else None
    if not user:
        user = User.objects.filter(role='student').first()

    if user:
        try:
            MoodHistory.objects.create(user=user, mood=mood)
        except Exception:
            pass

    # Fetch matching Books & Resources
    matching_books = list(Book.objects.filter(moods=mood).select_related('subject', 'category')[:15])
    matching_resources = list(Resource.objects.filter(moods=mood).select_related('subject')[:25])

    # If few matching items, supplement with general items
    if len(matching_books) < 3:
        extra_books = list(Book.objects.exclude(id__in=[b.id for b in matching_books])[:5])
        matching_books.extend(extra_books)

    if len(matching_resources) < 5:
        extra_res = list(Resource.objects.exclude(id__in=[r.id for r in matching_resources])[:10])
        matching_resources.extend(extra_res)

    # Build standardized queue items
    queue = []

    # Format resources (videos, ebooks, audio, notes)
    formatted_resources = []
    for r in matching_resources:
        thumb = ''
        if r.thumbnail:
            try:
                thumb = r.thumbnail.url
            except Exception:
                thumb = ''
        elif r.auto_thumbnail:
            thumb = r.auto_thumbnail

        item_type = r.type
        type_labels = {
            'video': 'Video Lecture',
            'audio': 'Royalty-Free Audio',
            'ebook': 'E-Book',
            'notes': 'Lecture Notes',
            'image': 'Diagram',
        }

        formatted_resources.append({
            'id': f"resource-{r.id}",
            'source_id': r.id,
            'item_type': item_type,
            'type_label': type_labels.get(item_type, 'Resource'),
            'title': r.title,
            'author': r.subject.name if r.subject else 'Academic Faculty',
            'description': r.description or 'Curated academic resource aligned with your current mindset.',
            'subject': r.subject.name if r.subject else 'General',
            'youtube_id': r.youtube_id,
            'video_url': r.video_url or '',
            'audio_url': r.audio_url or '',
            'file_url': r.file_url.url if r.file_url else '',
            'thumbnail': thumb,
        })

    # Format books
    formatted_books = []
    for b in matching_books:
        cover = ''
        if b.cover_image:
            try:
                cover = b.cover_image.url
            except Exception:
                cover = ''

        formatted_books.append({
            'id': f"book-{b.id}",
            'source_id': b.id,
            'item_type': 'book',
            'type_label': 'Library Book',
            'title': b.title,
            'author': b.author or 'Library Collection',
            'description': b.description or f"Physical book available in library catalog. Book Code: {b.book_code or 'LIB-N/A'}",
            'subject': b.subject.name if b.subject else 'Library Shelf',
            'book_code': b.book_code or '',
            'total_copies': b.total_copies,
            'available_copies': b.available_copies,
            'thumbnail': cover,
        })

    # Interleave resources and books to create a rich mixed-type queue
    # Target: videos and audios early for instant playback, interspersed with books and ebooks
    videos_and_audios = [i for i in formatted_resources if i['item_type'] in ['video', 'audio']]
    ebooks_and_notes = [i for i in formatted_resources if i['item_type'] in ['ebook', 'notes', 'image']]

    # Interleave lists
    max_len = max(len(videos_and_audios), len(ebooks_and_notes), len(formatted_books))
    for i in range(max_len):
        if i < len(videos_and_audios):
            queue.append(videos_and_audios[i])
        if i < len(formatted_books):
            queue.append(formatted_books[i])
        if i < len(ebooks_and_notes):
            queue.append(ebooks_and_notes[i])

    # Limit to 20 items
    queue = queue[:20]

    return Response({
        'mood': MoodSerializer(mood).data,
        'queue': queue,
        'total': len(queue)
    })
