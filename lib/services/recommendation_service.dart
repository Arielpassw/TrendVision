import 'dart:convert';
import 'package:http/http.dart' as http;

class RecommendationService {
  static const String baseUrl = 
  
  'https://trendvision-backend.onrender.com/api';

  Future<Map<String, dynamic>> getRecommendations({
    required String sourceType,
    required String sourceValue,
    required List<String> selectedTopicIds,
    required List<Map<String, dynamic>> history,
  }) async {
    final uri = Uri.parse('$baseUrl/recommendations');

    final body = {
      'source': sourceType == 'user'
          ? {'type': 'user', 'uniqueId': sourceValue}
          : {'type': 'hashtag', 'hashtag': sourceValue},
      'selectedTopicIds': selectedTopicIds,
      'history': history,
    };

    final response = await http.post(
      uri,
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode(body),
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }

    throw Exception(
      'Error al obtener recomendaciones: '
      '${response.statusCode} ${response.body}',
    );
  }
}
