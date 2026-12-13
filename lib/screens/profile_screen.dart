
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../providers/recommendation_provider.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Mi perfil'),
        centerTitle: true,
      ),
      body: Consumer<RecommendationProvider>(
        builder: (context, provider, child) {
          return ListView(
            padding: const EdgeInsets.all(20),
            children: [
              const CircleAvatar(
                radius: 45,
                backgroundColor: Color(0xFF8B5CF6),
                child: Icon(
                  Icons.person,
                  size: 48,
                  color: Colors.white,
                ),
              ),
              const SizedBox(height: 16),
              const Center(
                child: Text(
                  'Usuario TrendVision',
                  style: TextStyle(
                    fontSize: 21,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
              const SizedBox(height: 8),
              const Center(
                child: Text(
                  'Descubre y analiza tendencias de TikTok',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: Colors.white70),
                ),
              ),
              const SizedBox(height: 28),
              Card(
                child: ListTile(
                  leading: const Icon(
                    Icons.video_library_outlined,
                    color: Color(0xFF8B5CF6),
                  ),
                  title: const Text('Videos consultados'),
                  subtitle: const Text(
                    'Resultados de la búsqueda actual',
                  ),
                  trailing: Text(
                    '${provider.recommendations.length}',
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Card(
                child: ListTile(
                  leading: const Icon(
                    Icons.sensors,
                    color: Color(0xFF8B5CF6),
                  ),
                  title: const Text('Acelerómetro'),
                  subtitle: const Text(
                    'Búsquedas mediante movimiento del dispositivo',
                  ),
                  trailing: const Icon(
                    Icons.check_circle,
                    color: Colors.green,
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Card(
                child: const ListTile(
                  leading: Icon(
                    Icons.cloud_outlined,
                    color: Color(0xFF8B5CF6),
                  ),
                  title: Text('Servicio de recomendaciones'),
                  subtitle: Text(
                    'Conexión con el backend de TrendVision',
                  ),
                ),
              ),
              const SizedBox(height: 28),
              const Text(
                'Acerca de TrendVision',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              const Text(
                'TrendVision es una aplicación móvil que permite '
                'explorar videos de TikTok, analizar sus indicadores '
                'y descubrir contenido según los intereses del usuario.',
                style: TextStyle(
                  color: Colors.white70,
                  height: 1.5,
                ),
              ),
              const SizedBox(height: 16),
              const Center(
                child: Text(
                  'TrendVision · Aplicación académica',
                  style: TextStyle(
                    color: Colors.white38,
                    fontSize: 12,
                  ),
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}
