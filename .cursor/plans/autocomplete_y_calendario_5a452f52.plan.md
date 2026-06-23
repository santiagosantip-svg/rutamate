---
name: Autocomplete y calendario
overview: Convertir los campos de origen/destino en buscadores predictivos de cualquier ciudad (autocompletado con Nominatim/OSM, sin API key) y reemplazar el campo de texto de "Día y Hora" por un calendario personalizado con selector de hora. Se aplica al formulario de búsqueda (TripsTab) y al de publicar viaje (HomeTab).
todos:
  - id: geocode-service
    content: Crear src/services/geocodeService.ts con searchPlaces (Nominatim)
    status: completed
  - id: location-autocomplete
    content: Crear componente LocationAutocomplete con debounce, dropdown y onSelect de coords
    status: completed
  - id: datetime-picker
    content: Crear componente DateTimePicker con calendario y selector de hora (modos datetime/time)
    status: completed
  - id: integrate-tripstab
    content: Integrar autocomplete y calendario en el formulario de búsqueda de TripsTab (incluye swap de coords)
    status: completed
  - id: integrate-hometab
    content: Integrar autocomplete y time picker en el formulario de publicar de HomeTab y usar coords en handlePublishSubmit
    status: completed
isProject: false
---

# Inputs predictivos (autocomplete) + calendario personalizado

## Objetivo

- Origen y destino: input predictivo que busca lugares de cualquier ciudad/país y muestra sugerencias mientras se escribe. Al elegir una, se guardan nombre + coordenadas reales.
- Día y Hora: calendario personalizado (popover con cuadrícula de días + selector de hora) acorde al diseño de la app.
- Aplicar en ambos formularios: búsqueda en `[src/components/TripsTab.tsx](src/components/TripsTab.tsx)` y publicar en `[src/components/HomeTab.tsx](src/components/HomeTab.tsx)`.

## Por qué Nominatim (OSM)

Encaja con el stack actual (ya usamos OSM/OSRM en `[src/services/routeService.ts](src/services/routeService.ts)`): es gratis, sin API key, y devuelve coordenadas que alimentan directamente el `TripRouteMap` existente. No requiere instalar dependencias nuevas.

## Flujo de datos

```mermaid
flowchart LR
  user["Usuario escribe"] --> Auto["LocationAutocomplete"]
  Auto -->|"debounce 350ms"| Geo["geocodeService.searchPlaces"]
  Geo --> Nominatim["Nominatim API (OSM)"]
  Nominatim --> sugg["Sugerencias + lat/lng"]
  sugg --> Auto
  Auto -->|"onSelect"| coords["estado origen/destino + coords"]
  coords --> Trip["Trip / búsqueda / TripRouteMap"]
```



## Cambios concretos

### 1. Servicio de geocodificación (nuevo)

Crear `[src/services/geocodeService.ts](src/services/geocodeService.ts)`:

- `interface GeocodeResult { displayName: string; shortName: string; lat: number; lng: number; }`
- `async function searchPlaces(query, signal?): Promise<GeocodeResult[]>` que llama a:
`https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&accept-language=es&q={query}`
- Mapea la respuesta a `GeocodeResult` (`display_name`, `lat`, `lon`).
- Manejo de error/`AbortError`: retorna `[]`.
- Nota de uso: Nominatim permite ~1 req/seg; el debounce + `AbortController` en el componente cubren esto.

### 2. Componente LocationAutocomplete (nuevo)

Crear `[src/components/LocationAutocomplete.tsx](src/components/LocationAutocomplete.tsx)`:

**Props:**

- `value: string`, `onChange(text: string)`
- `onSelect(result: { displayName: string; lat: number; lng: number })`
- `label: string`, `placeholder?: string`
- `iconColor?: string` (primary para origen, error para destino)
- `variant: 'search' | 'publish'` (para igualar el estilo de cada formulario)

**Comportamiento:**

- Debounce ~350ms sobre el texto; cancela peticiones previas con `AbortController`.
- Dropdown absoluto con la lista de sugerencias; estado de carga ("Buscando...") y vacío.
- Al hacer clic en una sugerencia: llama `onChange(shortName)` + `onSelect({lat,lng})` y cierra.
- Cierre al hacer clic fuera (listener en `document`) y con `Escape`.
- `z-index` alto en el dropdown para que quede por encima del resto.

### 3. Componente DateTimePicker (nuevo)

Crear `[src/components/DateTimePicker.tsx](src/components/DateTimePicker.tsx)`:

**Props:**

- `value: string` (texto mostrado), `onChange(display: string, date: Date)`
- `mode: 'datetime' | 'time'` (datetime para "Día y Hora" en búsqueda; time para "Hora Salida" en publicar)
- `variant: 'search' | 'publish'`

**Comportamiento:**

- Botón/campo que abre un popover.
- Cuadrícula de calendario: navegación mes anterior/siguiente, selección de día, resalta hoy y el día elegido (modo `datetime`).
- Selector de hora: `<select>` de hora (00-23) y minutos (en pasos de 15), o lista compacta.
- Formatea la salida: ej. `Hoy, 18:00` si es hoy, o `21 Jun, 18:00`; en modo `time` solo `18:00`.
- Cierre al hacer clic fuera y con `Escape`.
- Sin dependencias nuevas (cálculo de días con `Date` nativo).

### 4. Integrar en TripsTab (búsqueda)

En `[src/components/TripsTab.tsx](src/components/TripsTab.tsx)` (campos actuales en líneas ~213-254):

- Añadir estado de coordenadas: `originCoords`, `destinationCoords` (`{lat,lng} | null`).
- Reemplazar el input de **Origen** (213-225) por `<LocationAutocomplete variant="search" label="Punto de Origen" iconColor="primary" value={origin} onChange={setOrigin} onSelect={...} />`.
- Reemplazar el input de **Destino** (227-239) análogamente con `iconColor="error"`.
- Reemplazar el input de **Día y Hora** (243-254) por `<DateTimePicker mode="datetime" variant="search" value={dateTime} onChange={(d) => setDateTime(d)} />`.
- Mantener el botón **swap** (203-211): al intercambiar, también intercambiar las coords.

### 5. Integrar en HomeTab (publicar)

En `[src/components/HomeTab.tsx](src/components/HomeTab.tsx)` (modal, líneas ~296-332):

- Añadir estado `originCoords`, `destinationCoords`.
- Reemplazar inputs de origen (300-306) y destino (312-318) por `<LocationAutocomplete variant="publish" ... />`.
- Reemplazar el input de "Hora Salida" (325-331) por `<DateTimePicker mode="time" variant="publish" value={formTime} onChange={(t) => setFormTime(t)} />`.
- En `handlePublishSubmit` (líneas 37-38): usar `originCoords`/`destinationCoords` cuando existan; si no, mantener el fallback `getCoordsForLocation(...)` actual.
- Atención al `overflow-y-auto` del contenedor del modal (línea 279): el dropdown debe poder mostrarse sin recortarse (limitar a ~5 sugerencias con scroll propio y z-index alto).

## Notas y limitaciones (aceptables para prototipo)

- Nominatim público tiene límite de ~1 req/seg; el debounce lo respeta. Para producción se recomienda un proveedor propio o de pago.
- El formulario de búsqueda actualmente no filtra la lista de viajes mock; este cambio captura origen/destino + coords y mejora UX, pero no se añade lógica de filtrado de resultados (fuera de alcance salvo que se pida).

## Archivos a tocar

- `src/services/geocodeService.ts` — nuevo (búsqueda Nominatim)
- `src/components/LocationAutocomplete.tsx` — nuevo (input predictivo)
- `src/components/DateTimePicker.tsx` — nuevo (calendario + hora)
- `src/components/TripsTab.tsx` — usar ambos componentes en búsqueda
- `src/components/HomeTab.tsx` — usar ambos componentes en publicar

