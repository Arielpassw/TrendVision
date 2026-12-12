
class RecommendationVideo {
  final String id;
  final String description;
  final String? createdAt;
  final String? language;
  final RecommendationAuthor author;
  final RecommendationIndicators indicators;
  final RecommendationMedia media;
  final List<String> hashtags;
  final RecommendationSound sound;
  final RecommendationMetadata metadata;
  final TrendIndicators trendIndicators;
  final RecommendationMetrics recommendation;

  RecommendationVideo({
    required this.id,
    required this.description,
    this.createdAt,
    this.language,
    required this.author,
    required this.indicators,
    required this.media,
    required this.hashtags,
    required this.sound,
    required this.metadata,
    required this.trendIndicators,
    required this.recommendation,
  });

  factory RecommendationVideo.fromJson(Map<String, dynamic> json) {
    return RecommendationVideo(
      id: json['id']?.toString() ?? '',
      description: json['description']?.toString() ?? '',
      createdAt: json['createdAt']?.toString(),
      language: json['language']?.toString(),
      author: RecommendationAuthor.fromJson(
        _asMap(json['author']),
      ),
      indicators: RecommendationIndicators.fromJson(
        _asMap(json['indicators']),
      ),
      media: RecommendationMedia.fromJson(
        _asMap(json['media']),
      ),
      hashtags: _asList(json['hashtags'])
          .map((item) {
            if (item is Map) {
              return item['name']?.toString() ?? '';
            }
            return item.toString();
          })
          .where((item) => item.isNotEmpty)
          .toList(),
      sound: RecommendationSound.fromJson(
        _asMap(json['sound']),
      ),
      metadata: RecommendationMetadata.fromJson(
        _asMap(json['metadata']),
      ),
      trendIndicators: TrendIndicators.fromJson(
        _asMap(json['trendIndicators']),
      ),
      recommendation: RecommendationMetrics.fromJson(
        _asMap(json['recommendation']),
      ),
    );
  }
}

class RecommendationAuthor {
  final String? id;
  final String? username;
  final String? nickname;
  final bool verified;
  final String? avatarUrl;

  RecommendationAuthor({
    this.id,
    this.username,
    this.nickname,
    required this.verified,
    this.avatarUrl,
  });

  factory RecommendationAuthor.fromJson(
    Map<String, dynamic> json,
  ) {
    final avatar = _asMap(json['avatar']);

    return RecommendationAuthor(
      id: json['id']?.toString(),
      username: json['username']?.toString(),
      nickname: json['nickname']?.toString(),
      verified: json['verified'] == true,
      avatarUrl: json['avatarUrl']?.toString() ??
          avatar['medium']?.toString() ??
          avatar['thumbnail']?.toString() ??
          avatar['large']?.toString(),
    );
  }
}

class RecommendationIndicators {
  final num views;
  final num likes;
  final num comments;
  final num shares;
  final num saves;
  final num durationSeconds;
  final num width;
  final num height;

  RecommendationIndicators({
    required this.views,
    required this.likes,
    required this.comments,
    required this.shares,
    required this.saves,
    required this.durationSeconds,
    required this.width,
    required this.height,
  });

  factory RecommendationIndicators.fromJson(
    Map<String, dynamic> json,
  ) {
    return RecommendationIndicators(
      views: _asNum(json['views']),
      likes: _asNum(json['likes']),
      comments: _asNum(json['comments']),
      shares: _asNum(json['shares']),
      saves: _asNum(json['saves']),
      durationSeconds: _asNum(json['durationSeconds']),
      width: _asNum(json['width']),
      height: _asNum(json['height']),
    );
  }
}

class RecommendationMedia {
  final String? coverUrl;
  final String? dynamicCoverUrl;
  final String? videoUrl;

  RecommendationMedia({
    this.coverUrl,
    this.dynamicCoverUrl,
    this.videoUrl,
  });

  factory RecommendationMedia.fromJson(
    Map<String, dynamic> json,
  ) {
    return RecommendationMedia(
      coverUrl: json['coverUrl']?.toString(),
      dynamicCoverUrl: json['dynamicCoverUrl']?.toString(),
      videoUrl: json['videoUrl']?.toString(),
    );
  }

  String? get thumbnailUrl {
    return _validUrl(coverUrl) ??
        _validUrl(dynamicCoverUrl);
  }
}

class RecommendationSound {
  final String? id;
  final String? title;
  final String? author;

  RecommendationSound({
    this.id,
    this.title,
    this.author,
  });

  factory RecommendationSound.fromJson(
    Map<String, dynamic> json,
  ) {
    return RecommendationSound(
      id: json['id']?.toString(),
      title: json['title']?.toString(),
      author: json['author']?.toString(),
    );
  }
}

class RecommendationMetadata {
  final Map<String, dynamic> location;
  final String? playlistId;
  final bool isAd;
  final bool isAiGenerated;

  RecommendationMetadata({
    required this.location,
    this.playlistId,
    required this.isAd,
    required this.isAiGenerated,
  });

  factory RecommendationMetadata.fromJson(
    Map<String, dynamic> json,
  ) {
    return RecommendationMetadata(
      location: _asMap(json['location']),
      playlistId: json['playlistId']?.toString(),
      isAd: json['isAd'] == true,
      isAiGenerated: json['isAiGenerated'] == true,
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
      relevance: _asNum(json['relevance']),
      interaction: _asNum(json['interaction']),
      popularity: _asNum(json['popularity']),
      freshness: _asNum(json['freshness']),
      score: _asNum(json['score']),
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
      matchedTopics: _asList(json['matchedTopics'])
          .map((item) => item.toString())
          .toList(),
      historyAffinity: _asNum(json['historyAffinity']),
      score: _asNum(json['score']),
    );
  }
}

// Helpers para interpretar respuestas JSON de forma segura.

Map<String, dynamic> _asMap(dynamic value) {
  if (value is Map<String, dynamic>) {
    return value;
  }

  if (value is Map) {
    return Map<String, dynamic>.from(value);
  }

  return {};
}

List<dynamic> _asList(dynamic value) {
  return value is List ? value : [];
}

num _asNum(dynamic value) {
  if (value is num) return value;
  return num.tryParse(value?.toString() ?? '') ?? 0;
}

String? _validUrl(String? value) {
  if (value == null || value.isEmpty) return null;

  final uri = Uri.tryParse(value);

  if (uri == null ||
      (uri.scheme != 'http' && uri.scheme != 'https')) {
    return null;
  }

  return value;
}
