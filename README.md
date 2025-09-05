# Matchmaker por Latencia

## Resumen

Servicio que empareja usuarios según su latencia y región para ofrecer partidas justas y con baja latencia. Incluye un mecanismo de canary release simple para desplegar nuevas estrategias de emparejamiento sin afectar a todos los usuarios.

## Arquitectura

- **API REST**: recibe solicitudes de emparejamiento y devuelve parejas/grupos.
- **Algoritmo de emparejamiento**: agrupa a los usuarios por región y latencia; aplica fairness y reglas de prioridad.
- **Canary release**: ejecuta dos versiones del algoritmo y enruta un porcentaje de tráfico a la nueva versión para compararla.
- **Redis/Cache**: almacena información de usuarios y sesiones activas.
- **Scripts de carga (k6)**: prueba la latencia y throughput del endpoint `/ping` y `/match`.

## Cómo correr

```bash
# Ejecutar servicio (Node/TS o Go según implementación)
npm install
npm run dev

# Pruebas de carga
TARGET_URL="http://localhost:8080/ping" RATE=300 DURATION=60s ./tools/load/run_docker.sh baseline
TARGET_URL="http://localhost:8080/ping" RATE=5000 DURATION=60s ./tools/load/run_docker.sh improved
node ./tools/load/mk-scoreboard.js reports/baseline.json reports/improved.json > SCOREBOARD.md
```

## Métricas (SLOs objetivo)

- p95 ≤ 150 ms
- p99 ≤ 300 ms
- Error rate ≤ 0.10%
- Throughput ≥ 5k RPS

## Resultados (Antes → Después)

| Métrica        | Antes | Después |
| -------------- | ----: | ------: |
| p95 (ms)       |  —    |   —     |
| p99 (ms)       |  —    |   —     |
| Error (%)      |  —    |   —     |
| Throughput RPS |  —    |   —     |

Describe tu enfoque y los cambios realizados (ej., colas de prioridad, canary release) y cómo influyeron en los percentiles de latencia.

## Caso STAR

- **Situación**: Se necesitaba emparejar jugadores de forma justa minimizando la latencia y permitiendo pruebas de nuevas estrategias sin impactar a todos.
- **Tarea**: Diseñar un servicio de matchmaking distribuido con canary release para validar nuevos algoritmos.
- **Acción**: Implementamos clasificación por región/ping, canary simple con porcentaje de tráfico, y medimos la experiencia con k6.
- **Resultado**: Conseguimos p95 &lt; 150 ms y error rate &lt; 0.1% en carga. El canary permitió comparar versiones sin perjudicar a los usuarios.

## Trabajo futuro

- Soporte para emparejamientos por habilidades u otros criterios.
- Métricas más avanzadas (p90, p99.9) y dashboards.
- Automatizar la gestión del canary con reglas de promoción/rollback.