---
name: Mapa OSM rutas
overview: Reemplazar la imagen estática del mapa en TripsTab por un mapa interactivo con Leaflet + OpenStreetMap y rutas reales trazadas por calles usando OSRM, sin API key.
todos:
  - id: install-deps
    content: Instalar leaflet, react-leaflet y @types/leaflet
    status: completed
  - id: extend-types-data
    content: Agregar originLat/Lng y destinationLat/Lng a Trip, types.ts y data.ts
    status: completed
  - id: route-service
    content: Crear src/services/routeService.ts con fetch OSRM
    status: completed
  - id: trip-route-map
    content: Crear componente TripRouteMap.tsx con mapa, polilínea y marcadores
    status: completed
  - id: integrate-trips-tab
    content: Reemplazar 3 img estáticas en TripsTab (detalles, waitroom, tracking)
    status: completed
  - id: publish-ride-coords
    content: Actualizar handlePublishRide en App.tsx para incluir coordenadas
    status: completed
isProject: false
---

# Mapa interactivo con ruta por calles (OSM + Leaflet + OSRM)

## Contexto actual

En `[src/components/TripsTab.tsx](src/components/TripsTab.tsx)`, la pantalla **Detalle de la ruta** (`currentStep === 'detalles'`) muestra un `<img>` estático (líneas 510-515). Hay imágenes similares en **waitroom** (785-797) y **tracking** (886-908).

Los viajes mock en `[src/data.ts](src/data.ts)` solo tienen nombres de texto (`originName`, `destinationName`, etc.) — **no tienen coordenadas**, lo cual impide trazar rutas sin geocodificar primero.

## Solución elegida

**Leaflet + react-leaflet + tiles de OpenStreetMap + OSRM** (servidor público de routing):

- Gratis, sin API key
- OSRM devuelve una polilínea GeoJSON que sigue calles reales
- Encaja con el stack React + Vite existente

```mermaid
flowchart LR
  dataTs["data.ts coords"] --> TripRouteMap
  TripRouteMap --> OSRM["OSRM API"]
  OSRM --> polyline["GeoJSON polyline"]
  polyline --> Leaflet["Leaflet Map"]
  Leaflet --> UI["TripsTab detalles/tracking/waitroom"]
```

## Cambios concretos

### 1. Extender el modelo de datos

En `[src/types.ts](src/types.ts)`, agregar coordenadas al tipo `Trip`:

```typescript
originLat: number;
originLng: number;
destinationLat: number;
destinationLng: number;
```

En `[src/data.ts](src/data.ts)`, añadir coordenadas reales de Ciudad de Guatemala para los 3 viajes mock:

| Viaje   | Origen (aprox.)                         | Destino (aprox.)                   |
| ------- | --------------------------------------- | ---------------------------------- |
| Carlos  | Ciudad Universitaria (14.599, -90.551)  | Centro Histórico (14.558, -90.733) |
| Elena   | Ciudad Universitaria                    | Centro Histórico                   |
| Roberto | Universidad del Valle (14.599, -90.514) | Zona Pradera (14.582, -90.515)     |

También actualizar `handlePublishRide` en `[src/App.tsx](src/App.tsx)` para que los viajes publicados incluyan coords (pueden reutilizar las del origen/destino del formulario con coords fijas de Ciudad Universitaria / Centro Histórico).

### 2. Servicio de routing

Crear `[src/services/routeService.ts](src/services/routeService.ts)`:

- Función `fetchDrivingRoute(origin, destination)` que llama a:
`https://router.project-osrm.org/route/v1/driving/{lng1},{lat1};{lng2},{lat2}?overview=full&geometries=geojson`
- Retorna array de `[lat, lng][]` para Leaflet
- Manejo de loading/error con fallback: si OSRM falla, dibujar línea recta entre origen y destino

### 3. Componente reutilizable de mapa

Crear `[src/components/TripRouteMap.tsx](src/components/TripRouteMap.tsx)`:

**Props:**

- `originLat`, `originLng`, `destinationLat`, `destinationLng`
- `height` (default `176px` para detalles)
- `showLiveBadge` (boolean — badge "En tiempo real")
- `progress?` (0-100, opcional — para animar marcador del auto en tracking)

**Comportamiento:**

- Al montar, fetch de ruta vía OSRM
- Renderiza mapa Leaflet con tiles OSM
- Marcador verde (origen) y rojo (destino)
- Polilínea azul (`#0078D4`, color primary de la app) sobre la ruta
- `fitBounds` automático para encuadrar toda la ruta
- Estado de carga: skeleton gris mientras fetch
- Si `progress` está definido, posiciona un marcador de auto sobre la polilínea según el % recorrido (reemplaza la animación CSS fake del tracking)

**Detalles técnicos:**

- Instalar: `leaflet`, `react-leaflet`, `@types/leaflet`
- Importar `leaflet/dist/leaflet.css` en el componente
- Fix clásico de iconos de Leaflet rotos en Vite (importar iconos manualmente)
- `MapContainer` con `scrollWheelZoom={false}` para no interferir con scroll móvil

### 4. Integrar en TripsTab

Reemplazar los 3 `<img>` estáticos en `[src/components/TripsTab.tsx](src/components/TripsTab.tsx)`:

| Paso       | Líneas  | Uso del componente                                                                    |
| ---------- | ------- | ------------------------------------------------------------------------------------- |
| `detalles` | 510-515 | `<TripRouteMap ... showLiveBadge />`                                                  |
| `waitroom` | 785-797 | `<TripRouteMap ... height="128px" />` con overlay de "5 minutos"                      |
| `tracking` | 886-908 | `<TripRouteMap ... progress={tripProgress} />` — elimina el marcador CSS animado fake |

### 5. Estilos

- El contenedor mantiene `h-44 rounded-2xl overflow-hidden` existente
- Badge "En tiempo real" se renderiza como overlay absoluto encima del mapa (igual que ahora)
- Sin cambios al resto del diseño de la pantalla

## Limitaciones conocidas (aceptables para prototipo)

- **OSRM público**: tiene rate limits (~1 req/s); suficiente para demo local
- **Coords fijas en mock**: no geocodifica texto libre del formulario de búsqueda (fuera de scope)
- **Tracking simulado**: el marcador se mueve sobre la ruta real, pero no hay GPS en vivo

## Archivos a tocar

| Archivo                           | Acción                                               |
| --------------------------------- | ---------------------------------------------------- |
| `package.json`                    | Agregar `leaflet`, `react-leaflet`, `@types/leaflet` |
| `src/types.ts`                    | Agregar coords al tipo `Trip`                        |
| `src/data.ts`                     | Agregar coords a cada viaje mock                     |
| `src/services/routeService.ts`    | **Nuevo** — fetch OSRM                               |
| `src/components/TripRouteMap.tsx` | **Nuevo** — mapa + ruta                              |
| `src/components/TripsTab.tsx`     | Reemplazar 3 imágenes estáticas                      |
| `src/App.tsx`                     | Coords en viajes publicados dinámicamente            |
