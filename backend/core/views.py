from django.db.models import Q
from django.http import JsonResponse
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from bookings.models import Booking
from bookings.serializers import BookingSerializer
from equipment.models import Category, Equipment
from equipment.serializers import CategorySerializer, EquipmentSerializer


def handler_404(request, exception=None):
    return JsonResponse({'detail': 'Not found.'}, status=404)


def handler_500(request):
    return JsonResponse({'detail': 'Internal server error.'}, status=500)


@api_view(['GET'])
@permission_classes([AllowAny])
def search(request):
    query = (request.query_params.get('q') or '').strip()
    result = {'query': query, 'equipment': [], 'categories': [], 'bookings': []}

    if not query:
        return Response(result)

    equipment_qs = Equipment.objects.filter(
        Q(name__icontains=query)
        | Q(description__icontains=query)
        | Q(category__name__icontains=query)
        | Q(category__slug__icontains=query),
    ).select_related('category')[:20]
    result['equipment'] = EquipmentSerializer(equipment_qs, many=True, context={'request': request}).data

    categories_qs = Category.objects.filter(
        Q(name__icontains=query)
        | Q(slug__icontains=query)
        | Q(description__icontains=query),
    )[:20]
    result['categories'] = CategorySerializer(categories_qs, many=True).data

    if request.user.is_authenticated:
        bookings_qs = Booking.objects.all()
        if not request.user.is_staff:
            bookings_qs = bookings_qs.filter(user=request.user)
        bookings_qs = bookings_qs.filter(
            Q(equipment__name__icontains=query)
            | Q(status__icontains=query),
        ).select_related('equipment')[:20]
        result['bookings'] = BookingSerializer(bookings_qs, many=True, context={'request': request}).data

    return Response(result)
