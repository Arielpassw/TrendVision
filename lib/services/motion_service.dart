
import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/foundation.dart';
import 'package:sensors_plus/sensors_plus.dart';

class MotionService {
  StreamSubscription<UserAccelerometerEvent>? _subscription;

  DateTime? _lastShakeTime;

  bool _isListening = false;

  // Intensidad mínima para considerar que hubo una sacudida.
  static const double _shakeThreshold = 12.0;

  // Tiempo mínimo entre detecciones.
  static const Duration _cooldown = Duration(seconds: 2);

  bool get isListening => _isListening;

  void start({
    required VoidCallback onShake,
    Function(Object error)? onError,
  }) {
    if (_isListening) return;

    _isListening = true;

    _subscription = userAccelerometerEventStream(
      samplingPeriod: SensorInterval.gameInterval,
    ).listen(
      (event) {
        _detectShake(event, onShake);
      },
      onError: (Object error) {
        stop();
        onError?.call(error);
      },
      cancelOnError: false,
    );
  }

  void _detectShake(
    UserAccelerometerEvent event,
    VoidCallback onShake,
  ) {
    // Calculamos la intensidad del movimiento en los tres ejes.
    final magnitude = math.sqrt(
      event.x * event.x +
          event.y * event.y +
          event.z * event.z,
    );

    if (magnitude < _shakeThreshold) return;

    final now = DateTime.now();

    // Evitamos múltiples activaciones por una misma sacudida.
    if (_lastShakeTime != null &&
        now.difference(_lastShakeTime!) < _cooldown) {
      return;
    }

    _lastShakeTime = now;

    onShake();
  }

  Future<void> stop() async {
    _isListening = false;

    await _subscription?.cancel();
    _subscription = null;
  }

  Future<void> dispose() async {
    await stop();
  }
}
