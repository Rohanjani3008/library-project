from django.core.management.base import BaseCommand
from moods.models import Mood
from books.models import Book
from resources.models import Resource
from academics.models import Subject


class Command(BaseCommand):
    help = 'Seeds moods and tags books and resources with moods'

    def handle(self, *args, **options):
        self.stdout.write('Seeding moods and tagging resources...')

        # 1. Define the 5 core moods
        mood_data = [
            {
                'name': 'Romantic',
                'icon': 'heart',
                'description': 'Poetic literature, classic drama, and relaxed reflective reading.',
                'color': '#D5851F'
            },
            {
                'name': 'Motivated',
                'icon': 'zap',
                'description': 'High-energy coding sprints, technical excellence, and ambitious projects.',
                'color': '#87A96B'
            },
            {
                'name': 'Stressed',
                'icon': 'feather',
                'description': 'Soothing ambient audio, calm summaries, and gentle revision.',
                'color': '#5A3E2B'
            },
            {
                'name': 'Curious',
                'icon': 'compass',
                'description': 'Fascinating architecture deep-dives, new tech, and intellectual rabbit holes.',
                'color': '#2B5B84'
            },
            {
                'name': 'Exam Panic',
                'icon': 'flame',
                'description': 'High-yield formula sheets, 10-minute crash courses, and previous year papers.',
                'color': '#C84B31'
            },
        ]

        mood_objects = {}
        for m in mood_data:
            obj, created = Mood.objects.get_or_create(
                name=m['name'],
                defaults={
                    'icon': m['icon'],
                    'description': m['description'],
                    'color': m['color'],
                }
            )
            mood_objects[m['name']] = obj
            status_text = 'Created' if created else 'Existing'
            self.stdout.write(f"  {status_text} mood: {obj.name}")

        # Get a fallback subject
        subject = Subject.objects.first()

        # 2. Add curated royalty-free and educational resources for each mood
        curated_resources = [
            # Romantic
            {
                'title': 'Classic Literature: The Art of Dramatic Monologue',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=oi2XkO_eBfI',
                'description': 'An analytical breakdown of dramatic dialogue and character perspective in classic literature.',
                'moods': ['Romantic'],
            },
            {
                'title': 'Clair de Lune (Public Domain Classical Reading Audio)',
                'type': 'audio',
                'audio_url': 'https://ia800504.us.archive.org/11/items/DebussyClairDeLune/DebussyClairDeLune.mp3',
                'description': 'Royalty-free public domain classical piano piece for peaceful contemplation and literary reading.',
                'moods': ['Romantic', 'Stressed'],
            },
            {
                'title': 'Romantic Poetry and Aesthetic Movements E-Book',
                'type': 'ebook',
                'description': 'Digital anthology of 19th-century nature and romantic prose.',
                'moods': ['Romantic'],
            },

            # Motivated
            {
                'title': 'Algorithms in 100 Seconds',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=nu_pCVPKzTk',
                'description': 'High-octane explanation of algorithmic efficiency, Big-O, and practical engineering choices.',
                'moods': ['Motivated'],
            },
            {
                'title': 'How to Master Data Structures and Problem Solving',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=bum_1950tSU',
                'description': 'Strategy guide for technical interview preparation and daily problem solving habits.',
                'moods': ['Motivated'],
            },
            {
                'title': 'Full Stack Developer Roadmap Guide',
                'type': 'ebook',
                'description': 'Step-by-step career blueprint for modern computer science scholars.',
                'moods': ['Motivated', 'Curious'],
            },

            # Stressed
            {
                'title': 'Gentle Rainfall for Focus and Stress Relief (Royalty-Free Audio)',
                'type': 'audio',
                'audio_url': 'https://actions.google.com/sounds/v1/weather/rain_heavy.ogg',
                'description': 'Continuous natural rain ambience to block distractions and lower study anxiety.',
                'moods': ['Stressed'],
            },
            {
                'title': 'Mindful Deep Work and Study Routine Lecture',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=1zx_GFlYv7U',
                'description': 'Calm guide to managing academic cognitive load and maintaining sustainable study habits.',
                'moods': ['Stressed'],
            },
            {
                'title': 'Calm Revision Strategy and Time-Boxing Template',
                'type': 'notes',
                'description': 'Printable checklist designed to break big syllabi into manageable 20-minute chunks.',
                'moods': ['Stressed'],
            },

            # Curious
            {
                'title': 'How Computers Work: What Makes a Computer a Computer',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=mCq8-xTH7jA',
                'description': 'Fascinating visual journey through logic gates, CPUs, and instruction pipelines.',
                'moods': ['Curious'],
            },
            {
                'title': 'Neural Networks Explained Visually',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=bfmFfD2RIcg',
                'description': 'An intuitive exploration of artificial intelligence, perceptrons, and backpropagation.',
                'moods': ['Curious'],
            },
            {
                'title': 'Modern Distributed Systems Architecture Guide',
                'type': 'ebook',
                'description': 'Deep architectural overview of microservices, raft consensus, and high-availability design.',
                'moods': ['Curious'],
            },

            # Exam Panic
            {
                'title': 'Database Normalization in 10 Minutes: 1NF, 2NF, 3NF, BCNF',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=GFQaEYEc8_8',
                'description': 'Rapid visual revision of database normalization tables and functional dependencies.',
                'moods': ['Exam Panic'],
            },
            {
                'title': 'SQL Joins Explained in 5 Minutes',
                'type': 'video',
                'video_url': 'https://www.youtube.com/watch?v=9yeOJ0ZMUYw',
                'description': 'Inner join, left join, right join, and full outer join with clear Venn diagrams.',
                'moods': ['Exam Panic'],
            },
            {
                'title': 'High-Yield Formula Sheet & Last-Hour Revision Deck',
                'type': 'notes',
                'description': 'Essential definitions, time complexities, and key exam proof templates.',
                'moods': ['Exam Panic'],
            },
        ]

        for item in curated_resources:
            res, _ = Resource.objects.get_or_create(
                title=item['title'],
                defaults={
                    'type': item['type'],
                    'video_url': item.get('video_url', ''),
                    'audio_url': item.get('audio_url', ''),
                    'description': item['description'],
                    'subject': subject,
                }
            )
            for m_name in item['moods']:
                if m_name in mood_objects:
                    res.moods.add(mood_objects[m_name])

        # 3. Tag existing books with appropriate moods
        all_books = list(Book.objects.all())
        mood_keys = list(mood_objects.keys())
        for idx, book in enumerate(all_books):
            # assign a primary mood cyclically so all moods have books
            primary_mood_name = mood_keys[idx % len(mood_keys)]
            book.moods.add(mood_objects[primary_mood_name])
            # add a secondary mood if book matches keywords
            title_lower = book.title.lower()
            if 'data' in title_lower or 'algorithm' in title_lower or 'code' in title_lower:
                book.moods.add(mood_objects['Motivated'])
                book.moods.add(mood_objects['Exam Panic'])
            elif 'network' in title_lower or 'system' in title_lower:
                book.moods.add(mood_objects['Curious'])
                book.moods.add(mood_objects['Exam Panic'])
            elif 'literature' in title_lower or 'story' in title_lower or 'novel' in title_lower:
                book.moods.add(mood_objects['Romantic'])

        # 4. Also tag existing resources
        all_resources = list(Resource.objects.all())
        for idx, r in enumerate(all_resources):
            assigned_mood_name = mood_keys[(idx + 1) % len(mood_keys)]
            r.moods.add(mood_objects[assigned_mood_name])

        self.stdout.write(self.style.SUCCESS('Successfully seeded moods and tagged books and resources.'))
