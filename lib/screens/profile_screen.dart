import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../providers/recommendation_provider.dart';
import '../theme/app_colors.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Mi perfil')),
      body: Consumer<RecommendationProvider>(
        builder: (context, provider, child) {
          return ListView(
            padding: const EdgeInsets.all(20),
            children: [
              const Center(
                child: CircleAvatar(
                  radius: 45,
                  backgroundColor: AppColors.surfaceSecondary,
                  child: Icon(Icons.person, size: 48, color: AppColors.cyan),
                ),
              ),
              const SizedBox(height: 16),
              const Center(
                child: Text(
                  'Usuario TrendVision',
                  style: TextStyle(
                    fontSize: 21,
                    fontWeight: FontWeight.bold,
                    color: AppColors.white,
                  ),
                ),
              ),
              const SizedBox(height: 8),
              const Center(
                child: Text(
                  'Descubre y analiza tendencias de TikTok',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: AppColors.grey),
                ),
              ),
              const SizedBox(height: 28),

              Card(
                child: ListTile(
                  leading: const Icon(
                    Icons.video_library_outlined,
                    color: AppColors.cyan,
                  ),
                  title: const Text('Videos consultados'),
                  subtitle: const Text('Resultados de la búsqueda actual'),
                  trailing: Text(
                    '${provider.recommendations.length}',
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                      color: AppColors.cyan,
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 12),

              Card(
                child: ListTile(
                  leading: const Icon(Icons.sensors, color: AppColors.cyan),
                  title: const Text('Acelerómetro'),
                  subtitle: const Text(
                    'Búsquedas mediante movimiento del dispositivo',
                  ),
                  trailing: const Icon(
                    Icons.info_outline,
                    color: AppColors.grey,
                  ),
                ),
              ),
              const SizedBox(height: 12),

              Card(
                child: const ListTile(
                  leading: Icon(Icons.cloud_outlined, color: AppColors.pink),
                  title: Text('Servicio de recomendaciones'),
                  subtitle: Text('Conexión con el backend de TrendVision'),
                ),
              ),
              const SizedBox(height: 28),

              const Text(
                'Acerca de TrendVision',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                  color: AppColors.white,
                ),
              ),
              const SizedBox(height: 8),
              const Text(
                'TrendVision es una aplicación móvil que permite '
                'explorar videos de TikTok, analizar sus indicadores '
                'y descubrir contenido según los intereses del usuario.',
                style: TextStyle(color: AppColors.grey, height: 1.5),
              ),
              const SizedBox(height: 16),

              const Center(
                child: Text(
                  'TrendVision · Aplicación académica',
                  style: TextStyle(color: AppColors.muted, fontSize: 12),
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}
