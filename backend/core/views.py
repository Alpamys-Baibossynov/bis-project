import unicodedata

from django.db.models import Q
from django.http import JsonResponse
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from bookings.models import Booking
from bookings.serializers import BookingSerializer
from equipment.models import Category, Equipment
from equipment.serializers import CategorySerializer, EquipmentSerializer

# The database stores English-only names/descriptions, so RU/KK search terms
# are expanded to their English equivalents before matching.
SYNONYMS = {
    'камера': 'camera',
    'камеры': 'cameras',
    'камералар': 'cameras',
    'объектив': 'lens',
    'объективы': 'lenses',
    'объективтер': 'lenses',
    'свет': 'lighting',
    'освещение': 'lighting',
    'жарық': 'lighting',
    'жарықтандыру': 'lighting',
    'звук': 'audio',
    'аудио': 'audio',
    'дыбыс': 'audio',
    'стабилизатор': 'stabilizer',
    'стабилизаторы': 'stabilizers',
    'стабилизаторлар': 'stabilizers',
    'тұрақтандырғыш': 'stabilizer',
    'дрон': 'drone',
    'дроны': 'drones',
    'дрондар': 'drones',
    'штатив': 'tripod',
    'микрофон': 'microphone',
    'микрофонда': 'microphone',
    'вспышка': 'strobe',
    'жинағы': 'kit',
    'комплект': 'kit',
    'рекордер': 'recorder',
    'слайдер': 'slider',
}


def normalize(value: str) -> str:
    return unicodedata.normalize('NFC', value).casefold().strip()


def expand_terms(query: str) -> list[str]:
    """Original query plus English synonyms of any RU/KK words it contains."""
    terms = {query}
    for ru_kk, en in SYNONYMS.items():
        if ru_kk in query:
            terms.add(en)
    return sorted(terms)


def handler_404(request, exception=None):
    return JsonResponse({'detail': 'Not found.'}, status=404)


def handler_500(request):
    return JsonResponse({'detail': 'Internal server error.'}, status=500)


@api_view(['GET'])
@permission_classes([AllowAny])
def search(request):
    query = normalize(request.query_params.get('q') or '')
    result = {'query': query, 'equipment': [], 'categories': [], 'bookings': []}

    if not query:
        return Response(result)

    terms = expand_terms(query)

    def any_term(*fields):
        combined = Q()
        for field in fields:
            for term in terms:
                combined |= Q(**{f'{field}__icontains': term})
        return combined

    equipment_qs = Equipment.objects.filter(
        any_term('name', 'description', 'category__name', 'category__slug'),
    ).select_related('category')[:20]
    result['equipment'] = EquipmentSerializer(equipment_qs, many=True, context={'request': request}).data

    categories_qs = Category.objects.filter(
        any_term('name', 'slug', 'description'),
    )[:20]
    result['categories'] = CategorySerializer(categories_qs, many=True).data

    if request.user.is_authenticated:
        bookings_qs = Booking.objects.all()
        if not request.user.is_staff:
            bookings_qs = bookings_qs.filter(user=request.user)
        bookings_qs = bookings_qs.filter(
            any_term('equipment__name', 'status'),
        ).select_related('equipment')[:20]
        result['bookings'] = BookingSerializer(bookings_qs, many=True, context={'request': request}).data

    return Response(result)
