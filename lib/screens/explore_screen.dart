
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';

import '../models/recommendation.dart';
import '../providers/recommendation_provider.dart';
import '../services/motion_service.dart';

class ExploreScreen extends StatefulWidget {
  const ExploreScreen({super.key});

  @override
  State<ExploreScreen> createState() => _ExploreScreenState();
}

class _ExploreScreenState extends State<ExploreScreen> {
  final TextEditingController _sourceController = TextEditingController();
  final MotionService _motionService = MotionService();

  String _sourceType = 'hashtag';
  bool _motionEnabled = false;
  String? _motionMessage;

  final List<String> _availableTopics = [
    'tecnologia',
    'deportes',
    'musica',
    'videojuegos',
    'noticias',
    'entretenimiento',
    'educacion',
    'ciencia',
    'moda',
    'cocina',
    'viajes',
    'humor',
  ];

  final Set<String> _selectedTopics = {
    'tecnologia',
    'entretenimiento',
  };

  @override
  void initState() {
    super.initState();
    _startMotionDetection();
  }

  void _startMotionDetection() {
    _motionService.start(
      onShake: _onShakeDetected,
      onError: (error) {
        if (!mounted) return;

        setState(() {
          _motionEnabled = false;
          _motionMessage = 'No se pudo acceder al acelerómetro.';
        });
      },
    );

    _motionEnabled = _motionService.isListening;
    _motionMessage = _motionEnabled
        ? 'Agita tu teléfono para descubrir tendencias.'
        : 'El sensor no está disponible.';
  }

  Future<void> _onShakeDetected() async {
    if (!mounted) return;

    final provider = context.read<RecommendationProvider>();

    if (provider.isLoading) return;

    if (_sourceController.text.trim().isEmpty) {
      setState(() {
        _motionMessage =
            'Ingresa un usuario o hashtag antes de agitar el teléfono.';
      });
      return;
    }

    if (_selectedTopics.isEmpty) {
      setState(() {
        _motionMessage = 'Selecciona al menos una categoría.';
      });
      return;
    }

    setState(() {
      _motionMessage = '¡Movimiento detectado! Buscando tendencias...';
    });

    await _searchRecommendations();
  }

  Future<void> _searchRecommendations() async {
    final sourceValue = _sourceController.text.trim();

    if (sourceValue.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Ingresa un usuario o hashtag para continuar.'),
        ),
      );
      return;
    }

    if (_selectedTopics.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Selecciona al menos una categoría.'),
        ),
      );
      return;
    }

    await context.read<RecommendationProvider>().fetchRecommendations(
      sourceType: _sourceType,
      sourceValue: sourceValue.replaceFirst(RegExp(r'^@|^#'), ''),
      selectedTopicIds: _selectedTopics.toList(),
    );

    if (!mounted) return;

    final provider = context.read<RecommendationProvider>();

    setState(() {
      _motionMessage = provider.errorMessage == null
          ? 'Búsqueda completada.'
          : 'No se pudo completar la búsqueda.';
    });
  }

  @override
  void dispose() {
    _sourceController.dispose();
    unawaited(_motionService.dispose());
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<RecommendationProvider>();

    return Scaffold(
      backgroundColor: const Color(0xFF0B1020),
      appBar: AppBar(
        title: const Text(
          'TrendVision',
          style: TextStyle(
            fontWeight: FontWeight.bold,
            color: Colors.white,
          ),
        ),
        backgroundColor: const Color(0xFF151C32),
        elevation: 0,
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Descubre tendencias',
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 26,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              const Text(
                'Encuentra contenido relevante de TikTok '
                'mediante análisis inteligente.',
                style: TextStyle(color: Colors.white70, fontSize: 14),
              ),
              const SizedBox(height: 20),

              _buildMotionCard(),

              const SizedBox(height: 28),

              _buildSectionTitle('1. Selecciona el tipo de búsqueda'),
              const SizedBox(height: 12),

              Row(
                children: [
                  Expanded(
                    child: _buildSourceOption(
                      title: 'Hashtag',
                      icon: Icons.tag,
                      value: 'hashtag',
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: _buildSourceOption(
                      title: 'Usuario',
                      icon: Icons.person_outline,
                      value: 'user',
                    ),
                  ),
                ],
              ),

              const SizedBox(height: 24),

              _buildSectionTitle('2. Ingresa tu búsqueda'),
              const SizedBox(height: 12),

              TextField(
                controller: _sourceController,
                style: const TextStyle(color: Colors.white),
                decoration: InputDecoration(
                  hintText: _sourceType == 'hashtag'
                      ? 'Ejemplo: tecnologia'
                      : 'Ejemplo: tv_asahi_news',
                  hintStyle: const TextStyle(color: Colors.white38),
                  prefixIcon: Icon(
                    _sourceType == 'hashtag' ? Icons.tag : Icons.person,
                    color: const Color(0xFF8B5CF6),
                  ),
                  filled: true,
                  fillColor: const Color(0xFF151C32),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(14),
                    borderSide: BorderSide.none,
                  ),
                ),
              ),

              const SizedBox(height: 24),

              _buildSectionTitle('3. Selecciona tus categorías'),
              const SizedBox(height: 8),

              const Text(
                'Puedes elegir una o varias categorías.',
                style: TextStyle(color: Colors.white60),
              ),

              const SizedBox(height: 14),

              Wrap(
                spacing: 10,
                runSpacing: 10,
                children: _availableTopics.map((topic) {
                  final selected = _selectedTopics.contains(topic);

                  return FilterChip(
                    label: Text(
                      topic[0].toUpperCase() + topic.substring(1),
                    ),
                    selected: selected,
                    onSelected: (value) {
                      setState(() {
                        if (value) {
                          _selectedTopics.add(topic);
                        } else {
                          _selectedTopics.remove(topic);
                        }
                      });
                    },
                    selectedColor: const Color(0xFF6D45C0),
                    backgroundColor: const Color(0xFF151C32),
                    checkmarkColor: Colors.white,
                    labelStyle: TextStyle(
                      color: selected ? Colors.white : Colors.white70,
                    ),
                    side: BorderSide.none,
                  );
                }).toList(),
              ),

              const SizedBox(height: 28),

              SizedBox(
                width: double.infinity,
                height: 54,
                child: ElevatedButton.icon(
                  onPressed:
                      provider.isLoading ? null : _searchRecommendations,
                  icon: const Icon(Icons.auto_awesome),
                  label: const Text(
                    'Generar recomendaciones',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF8B5CF6),
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(14),
                    ),
                  ),
                ),
              ),

              const SizedBox(height: 28),

              if (provider.isLoading)
                const Center(
                  child: Padding(
                    padding: EdgeInsets.all(24),
                    child: Column(
                      children: [
                        CircularProgressIndicator(
                          color: Color(0xFF8B5CF6),
                        ),
                        SizedBox(height: 14),
                        Text(
                          'Analizando tendencias...',
                          style: TextStyle(color: Colors.white70),
                        ),
                      ],
                    ),
                  ),
                ),

              if (provider.errorMessage != null)
                _buildMessage(
                  provider.errorMessage!,
                  Colors.redAccent,
                ),

              if (!provider.isLoading &&
                  provider.errorMessage == null &&
                  provider.recommendations.isNotEmpty) ...[
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    _buildSectionTitle('Resultados'),
                    Text(
                      '${provider.total} videos',
                      style: const TextStyle(
                        color: Colors.white54,
                        fontSize: 13,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 14),
                ...provider.recommendations.map(_buildRecommendationCard),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMotionCard() {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: const Color(0xFF151C32),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: _motionEnabled
              ? const Color(0xFF8B5CF6)
              : Colors.white12,
        ),
      ),
      child: Row(
        children: [
          const Icon(
            Icons.vibration,
            color: Color(0xFFA78BFA),
            size: 32,
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Detección de movimiento',
                  style: TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 5),
                Text(
                  _motionMessage ?? 'Inicializando sensor...',
                  style: const TextStyle(
                    color: Colors.white60,
                    fontSize: 12,
                  ),
                ),
              ],
            ),
          ),
          Icon(
            _motionEnabled ? Icons.check_circle : Icons.info_outline,
            color: _motionEnabled
                ? Colors.greenAccent
                : Colors.orangeAccent,
          ),
        ],
      ),
    );
  }

  Widget _buildSourceOption({
    required String title,
    required IconData icon,
    required String value,
  }) {
    final selected = _sourceType == value;

    return InkWell(
      borderRadius: BorderRadius.circular(14),
      onTap: () {
        setState(() {
          _sourceType = value;
        });
      },
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 18),
        decoration: BoxDecoration(
          color: selected
              ? const Color(0xFF6D45C0)
              : const Color(0xFF151C32),
          borderRadius: BorderRadius.circular(14),
          border: Border.all(
            color: selected
                ? const Color(0xFF9B7AEF)
                : Colors.white10,
          ),
        ),
        child: Column(
          children: [
            Icon(icon, color: Colors.white, size: 28),
            const SizedBox(height: 8),
            Text(
              title,
              style: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Text(
      title,
      style: const TextStyle(
        color: Colors.white,
        fontSize: 17,
        fontWeight: FontWeight.bold,
      ),
    );
  }

  Widget _buildMessage(String message, Color color) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.12),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: color.withValues(alpha: 0.4),
        ),
      ),
      child: Text(
        message,
        style: TextStyle(color: color),
      ),
    );
  }

  Widget _buildRecommendationCard(RecommendationVideo video) {
    final thumbnail = video.media.thumbnailUrl;
    final username = video.author.username;
    final nickname = video.author.nickname;

    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 18),
      decoration: BoxDecoration(
        color: const Color(0xFF151C32),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: Colors.white10),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Stack(
            children: [
              AspectRatio(
                aspectRatio: 16 / 9,
                child: thumbnail != null
                    ? Image.network(
                        thumbnail,
                        width: double.infinity,
                        fit: BoxFit.cover,
                        errorBuilder: (context, error, stackTrace) {
                          return _buildImagePlaceholder();
                        },
                      )
                    : _buildImagePlaceholder(),
              ),
              Positioned(
                top: 12,
                left: 12,
                child: _buildScoreBadge(
                  'Tendencia ${video.trendIndicators.score.toStringAsFixed(1)}',
                  const Color(0xFF8B5CF6),
                ),
              ),
              if (video.indicators.durationSeconds > 0)
                Positioned(
                  bottom: 10,
                  right: 10,
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 8,
                      vertical: 5,
                    ),
                    decoration: BoxDecoration(
                      color: Colors.black87,
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(
                      _formatDuration(
                        video.indicators.durationSeconds,
                      ),
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ),
            ],
          ),

          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    _buildAuthorAvatar(video.author.avatarUrl),
                    const SizedBox(width: 11),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Flexible(
                                child: Text(
                                  nickname?.isNotEmpty == true
                                      ? nickname!
                                      : username ?? 'Creador de TikTok',
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(
                                    color: Colors.white,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                              ),
                              if (video.author.verified) ...[
                                const SizedBox(width: 5),
                                const Icon(
                                  Icons.verified,
                                  color: Color(0xFF60A5FA),
                                  size: 16,
                                ),
                              ],
                            ],
                          ),
                          if (username?.isNotEmpty == true)
                            Text(
                              '@$username',
                              style: const TextStyle(
                                color: Colors.white54,
                                fontSize: 12,
                              ),
                            ),
                        ],
                      ),
                    ),
                    _buildScoreBadge(
                      'TOP ${video.recommendation.score.toStringAsFixed(1)}',
                      const Color(0xFF256D55),
                    ),
                  ],
                ),

                const SizedBox(height: 16),

                Text(
                  video.description.isEmpty
                      ? 'Video sin descripción'
                      : video.description,
                  maxLines: 4,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 14,
                    height: 1.45,
                  ),
                ),

                if (video.hashtags.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 7,
                    runSpacing: 7,
                    children: video.hashtags.take(8).map((hashtag) {
                      return Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 9,
                          vertical: 5,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFF272344),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Text(
                          '#$hashtag',
                          style: const TextStyle(
                            color: Color(0xFFC4B5FD),
                            fontSize: 11,
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ],

                const SizedBox(height: 18),
                const Divider(color: Colors.white12),
                const SizedBox(height: 12),

                const Text(
                  'Interacciones',
                  style: TextStyle(
                    color: Colors.white70,
                    fontSize: 13,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 12),

                Wrap(
                  spacing: 17,
                  runSpacing: 12,
                  children: [
                    _buildMetric(
                      Icons.visibility_outlined,
                      video.indicators.views,
                    ),
                    _buildMetric(
                      Icons.favorite_border,
                      video.indicators.likes,
                    ),
                    _buildMetric(
                      Icons.mode_comment_outlined,
                      video.indicators.comments,
                    ),
                    _buildMetric(
                      Icons.share_outlined,
                      video.indicators.shares,
                    ),
                    _buildMetric(
                      Icons.bookmark_border,
                      video.indicators.saves,
                    ),
                  ],
                ),

                const SizedBox(height: 18),

                _buildScoreRow(
                  'Relevancia',
                  video.trendIndicators.relevance,
                ),
                _buildScoreRow(
                  'Interacción',
                  video.trendIndicators.interaction,
                ),
                _buildScoreRow(
                  'Popularidad',
                  video.trendIndicators.popularity,
                ),
                _buildScoreRow(
                  'Vigencia',
                  video.trendIndicators.freshness,
                ),

                const SizedBox(height: 16),

                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton.icon(
                    onPressed: () => _openTikTokVideo(video),
                    icon: const Icon(Icons.open_in_new),
                    label: const Text('Ver en TikTok'),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF8B5CF6),
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                    ),
                  ),
                ),

                if (video.recommendation.matchedTopics.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  const Text(
                    'Categorías relacionadas',
                    style: TextStyle(
                      color: Colors.white70,
                      fontSize: 12,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 7),
                  Text(
                    video.recommendation.matchedTopics.join(' · '),
                    style: const TextStyle(
                      color: Color(0xFFA78BFA),
                      fontSize: 12,
                    ),
                  ),
                ],

                if (video.createdAt != null) ...[
                  const SizedBox(height: 12),
                  Text(
                    'Publicado: ${_formatDate(video.createdAt!)}',
                    style: const TextStyle(
                      color: Colors.white38,
                      fontSize: 11,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _openTikTokVideo(RecommendationVideo video) async {
    final username = video.author.username?.trim();
    final videoId = video.id.trim();

    if (username == null ||
        username.isEmpty ||
        videoId.isEmpty ||
        username.contains('/') ||
        username.contains(' ')) {
      _showOpenVideoError(
        'No se pudo obtener un enlace válido para este video.',
      );
      return;
    }

    final uri = Uri.https(
      'www.tiktok.com',
      '/@$username/video/$videoId',
    );

    try {
      final opened = await launchUrl(
        uri,
        mode: LaunchMode.externalApplication,
      );

      if (!opened && mounted) {
        _showOpenVideoError(
          'No se pudo abrir el video. Comprueba tu conexión.',
        );
      }
    } catch (error) {
      if (!mounted) return;

      _showOpenVideoError(
        'Ocurrió un error al intentar abrir TikTok.',
      );
    }
  }

  void _showOpenVideoError(String message) {
    if (!mounted) return;

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  Widget _buildImagePlaceholder() {
    return Container(
      color: const Color(0xFF252D46),
      child: const Center(
        child: Icon(
          Icons.video_library_outlined,
          color: Colors.white38,
          size: 48,
        ),
      ),
    );
  }

  Widget _buildAuthorAvatar(String? avatarUrl) {
    return CircleAvatar(
      radius: 23,
      backgroundColor: const Color(0xFF34304F),
      backgroundImage: avatarUrl != null &&
              avatarUrl.startsWith('http')
          ? NetworkImage(avatarUrl)
          : null,
      child: avatarUrl == null ||
              !avatarUrl.startsWith('http')
          ? const Icon(
              Icons.person,
              color: Colors.white70,
            )
          : null,
    );
  }

  Widget _buildScoreBadge(String text, Color color) {
    return Container(
      padding: const EdgeInsets.symmetric(
        horizontal: 9,
        vertical: 6,
      ),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(8),
      ),
      child: Text(
        text,
        style: const TextStyle(
          color: Colors.white,
          fontSize: 11,
          fontWeight: FontWeight.bold,
        ),
      ),
    );
  }

  Widget _buildMetric(IconData icon, num value) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 16, color: Colors.white54),
        const SizedBox(width: 5),
        Text(
          _formatNumber(value),
          style: const TextStyle(
            color: Colors.white70,
            fontSize: 12,
          ),
        ),
      ],
    );
  }

  Widget _buildScoreRow(String label, num score) {
    final normalizedScore = score.clamp(0, 100).toDouble();

    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Row(
        children: [
          SizedBox(
            width: 95,
            child: Text(
              label,
              style: const TextStyle(
                color: Colors.white60,
                fontSize: 12,
              ),
            ),
          ),
          Expanded(
            child: ClipRRect(
              borderRadius: BorderRadius.circular(10),
              child: LinearProgressIndicator(
                value: normalizedScore / 100,
                minHeight: 6,
                backgroundColor: Colors.white10,
                valueColor: const AlwaysStoppedAnimation(
                  Color(0xFF8B5CF6),
                ),
              ),
            ),
          ),
          const SizedBox(width: 9),
          SizedBox(
            width: 38,
            child: Text(
              normalizedScore.toStringAsFixed(1),
              textAlign: TextAlign.end,
              style: const TextStyle(
                color: Colors.white70,
                fontSize: 11,
              ),
            ),
          ),
        ],
      ),
    );
  }

  String _formatNumber(num value) {
    if (value >= 1000000) {
      return '${(value / 1000000).toStringAsFixed(1)} M';
    }

    if (value >= 1000) {
      return '${(value / 1000).toStringAsFixed(1)} K';
    }

    return value.toString();
  }

  String _formatDuration(num seconds) {
    final totalSeconds = seconds.toInt();
    final minutes = totalSeconds ~/ 60;
    final remainingSeconds = totalSeconds % 60;

    return '$minutes:${remainingSeconds.toString().padLeft(2, '0')}';
  }

  String _formatDate(String value) {
    final date = DateTime.tryParse(value);

    if (date == null) return value;

    final day = date.day.toString().padLeft(2, '0');
    final month = date.month.toString().padLeft(2, '0');
    final year = date.year;

    return '$day/$month/$year';
  }
}
