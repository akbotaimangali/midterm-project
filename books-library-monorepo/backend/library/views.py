from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Favorite
from .serializers import FavoriteSerializer
import requests

OPENLIB_SEARCH = "https://openlibrary.org/search.json"


@api_view(['GET'])
def search(request):
    q = request.GET.get('q', '').strip()
    if not q:
        return Response({'numFound': 0, 'docs': []})
    try:
        r = requests.get(OPENLIB_SEARCH, params={'q': q}, timeout=8)
        r.raise_for_status()
        data = r.json()
        docs = []
        for d in data.get('docs', []):
            docs.append({
                'key': d.get('key'),
                'title': d.get('title'),
                'author_name': d.get('author_name', []),
                'first_publish_year': d.get('first_publish_year'),
                'cover_i': d.get('cover_i'),
                'subject': d.get('subject', []),
            })
        return Response({'numFound': data.get('numFound', len(docs)), 'docs': docs})
    except Exception as e:
        # fallback если openlibrary недоступен
        fallback_books = [
            {
                "key": "/works/OL82548W",
                "title": "Harry Potter and the Order of the Phoenix",
                "author_name": ["J. K. Rowling"],
                "first_publish_year": 2003,
                "cover_i": 10523466,
                "subject": ["Fantasy", "Magic", "Adventure"]
            },
            {
                "key": "/works/OL82563W",
                "title": "Harry Potter and the Philosopher's Stone",
                "author_name": ["J. K. Rowling"],
                "first_publish_year": 1997,
                "cover_i": 10521270,
                "subject": ["Fantasy", "Friendship", "Courage"]
            },
        ]
        return Response({
            'numFound': len(fallback_books),
            'docs': fallback_books,
            'error': f"Offline mode used due to: {e}"
        })


@api_view(['GET', 'POST'])
def favorites(request):
    if request.method == 'GET':
        qs = Favorite.objects.order_by('-created_at')
        return Response(FavoriteSerializer(qs, many=True).data)

    serializer = FavoriteSerializer(data=request.data)
    if serializer.is_valid():
        fav = serializer.save()
        return Response(FavoriteSerializer(fav).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def delete_favorite(request, pk: int):
    try:
        fav = Favorite.objects.get(pk=pk)
    except Favorite.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    fav.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
