
class RecommendationVideo {
  final String id;
  final String description;
  final RecommendationIndicators indicators;
  final TrendIndicators trendIndicators;
  final RecommendationMetrics recommendation;

  RecommendationVideo({
    required this.id,
    required this.description,
    required this.indicators,
    required this.trendIndicators,
    required this.recommendation,
  });

  factory RecommendationVideo.fromJson(
    Map<String, dynamic> json,
  ) {
    return RecommendationVideo(
      id: json['id']?.toString() ?? '',
      description: json['description']?.toString() ?? '',
      indicators: RecommendationIndicators.fromJson(
        json['indicators'] ?? {},
      ),
      trendIndicators: TrendIndicators.fromJson(
        json['trendIndicators'] ?? {},
      ),
      recommendation: RecommendationMetrics.fromJson(
        json['recommendation'] ?? {},
      ),
    );
  }
}

class RecommendationIndicators {
  final num views;
  final num likes;
  final num comments;
  final num shares;
  final num saves;

  RecommendationIndicators({
    required this.views,
    required this.likes,
    required this.comments,
    required this.shares,
    required this.saves,
  });

  factory RecommendationIndicators.fromJson(
    Map<String, dynamic> json,
  ) {
    return RecommendationIndicators(
      views: json['views'] ?? 0,
      likes: json['likes'] ?? 0,
      comments: json['comments'] ?? 0,
      shares: json['shares'] ?? 0,
      saves: json['saves'] ?? 0,
    );
  }
}

class TrendIndicators {
  final num relevance;
  final num interaction;
  final num popularity;
  final num freshness;
  final num score;

  TrendIndicators({
    required this.relevance,
    required this.interaction,
    required this.popularity,
    required this.freshness,
    required this.score,
  });

  factory TrendIndicators.fromJson(
    Map<String, dynamic> json,
  ) {
    return TrendIndicators(
      relevance: json['relevance'] ?? 0,
      interaction: json['interaction'] ?? 0,
      popularity: json['popularity'] ?? 0,
      freshness: json['freshness'] ?? 0,
      score: json['score'] ?? 0,
    );
  }
}

class RecommendationMetrics {
  final List<String> matchedTopics;
  final num historyAffinity;
  final num score;

  RecommendationMetrics({
    required this.matchedTopics,
    required this.historyAffinity,
    required this.score,
  });

  factory RecommendationMetrics.fromJson(
    Map<String, dynamic> json,
  ) {
    return RecommendationMetrics(
      matchedTopics: List<String>.from(
        json['matchedTopics'] ?? [],
      ),
      historyAffinity: json['historyAffinity'] ?? 0,
      score: json['score'] ?? 0,
    );
  }
}
