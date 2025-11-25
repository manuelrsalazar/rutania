# recommend/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import serializers
from django.core.cache import cache
import logging

from items.models import Item
from items.serializers import ItemSerializer
from processor.scorer import score_items
from logic.engine import apply_rules

logger = logging.getLogger(__name__)

# Serializer para validar la carga útil entrante
class RecommendRequestSerializer(serializers.Serializer):
    preferences = serializers.DictField(child=serializers.JSONField(), required=False, default={})
    context = serializers.DictField(child=serializers.JSONField(), required=False, default={})
    top_k = serializers.IntegerField(required=False, min_value=1, default=10)

class RecommendView(APIView):
    """
    Endpoint POST /api/recommend/
    Body esperado:
    {
      "preferences": {"tags": ["education"], "price_max": 50},
      "context": {"time_of_day": "evening"},
      "top_k": 5
    }
    Responde:
    {"recommendations": [{...}, ...]}
    """

    def post(self, request):
        # 0) Validar input
        serializer = RecommendRequestSerializer(data=request.data)
        if not serializer.is_valid():
            return Response({"detail": "Payload inválido", "errors": serializer.errors},
                            status=status.HTTP_400_BAD_REQUEST)

        prefs = serializer.validated_data.get('preferences', {})
        context = serializer.validated_data.get('context', {})
        top_k = serializer.validated_data.get('top_k', 10)

        # 1) Intentar usar cache si aplica (por ejemplo, misma prefs y contexto)
        cache_key = f"recommend:{hash(frozenset(prefs.items()))}:{hash(frozenset(context.items()))}:{top_k}"
        cached = cache.get(cache_key)
        if cached is not None:
            logger.debug("Returning cached recommendations")
            return Response({"recommendations": cached})

        try:
            # 2) Cargar items desde DB como listas de dicts (más eficiente que serializar queryset completo)
            qs = Item.objects.all().values('id','title','tags','price','rating','metadata')
            items = list(qs)  # ahora cada item es un dict simple

            if not items:
                return Response({"recommendations": []})

            # 3) Processor (funcional) — devuelve lista de dicts con 'score'
            scored = score_items(items, prefs, context)

            # 4) Logic (reglas) — ajusta scores y añade razones
            adjusted = apply_rules(scored, prefs, context)

            # 5) Preparar el resultado: ordenar por score, truncar a top_k y añadir 'explanation' resumida
            adjusted_sorted = sorted(adjusted, key=lambda x: x.get('score', 0), reverse=True)
            top_results = adjusted_sorted[:top_k]

            # Añadir explicación compacta para cada item (puede ampliarse con /api/explain/<id>/)
            for it in top_results:
                # reasons puede venir de apply_rules; si no, generamos al menos una
                reasons = it.get('reasons', [])
                if not reasons:
                    # ejemplo de explicación por faltar reglas
                    reasons = [f"score base {it.get('score'):.3f}"]
                # Expose compact explanation and maintain full reasons separately
                it['explanation'] = " ; ".join(reasons)

            # 6) Guardar en cache por un tiempo corto (ej: 30s) para demos/perf
            cache.set(cache_key, top_results, timeout=30)

            return Response({"recommendations": top_results})
        except Exception as e:
            logger.exception("Error generando recomendaciones")
            return Response({"detail": "Error interno al generar recomendaciones"},
                            status=status.HTTP_500_INTERNAL_SERVER_ERROR)
