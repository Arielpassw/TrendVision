import 'package:flutter/foundation.dart';

import '../models/recommendation.dart';
import '../services/recommendation_service.dart';

class RecommendationProvider extends ChangeNotifier {
  final RecommendationService _service = RecommendationService();

  List<RecommendationVideo> _recommendations = [];

  bool _isLoading = false;

  String? _errorMessage;

  int _total = 0;

  List<RecommendationVideo> get recommendations => _recommendations;

  bool get isLoading => _isLoading;

  String? get errorMessage => _errorMessage;

  int get total => _total;

  Future<void> fetchRecommendations({
    required String sourceType,
    required String sourceValue,
    required List<String> selectedTopicIds,
    List<Map<String, dynamic>> history = const [],
  }) async {
    _isLoading = true;
    _errorMessage = null;

    notifyListeners();

    try {
      final result = await _service.getRecommendations(
        sourceType: sourceType,
        sourceValue: sourceValue,
        selectedTopicIds: selectedTopicIds,
        history: history,
      );

      if (result['success'] != true) {
        throw Exception('El backend no pudo generar las recomendaciones.');
      }

      final data = result['data'];

      if (data is! Map) {
        throw Exception(
          'La respuesta del servidor no tiene el formato esperado.',
        );
      }

      final recommendationsData = data['recommendations'];

      if (recommendationsData is! List) {
        throw Exception('No se encontró la lista de recomendaciones.');
      }

      _recommendations = recommendationsData
          .map(
            (video) => RecommendationVideo.fromJson(
              Map<String, dynamic>.from(video as Map),
            ),
          )
          .toList();

      _total = (data['total'] as num?)?.toInt() ?? _recommendations.length;
    } catch (error) {
      _recommendations = [];
      _total = 0;
      _errorMessage = error.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void clearRecommendations() {
    _recommendations = [];
    _total = 0;
    _errorMessage = null;
    _isLoading = false;

    notifyListeners();
  }
}
