# Design System RutaMate

## Principios de Diseño

- **Claridad en la transacción**: Los costos, divisiones y recompensas deben ser transparentes en todo momento
- **Confianza visual**: Uso consistente de elementos verificables y estados de seguridad
- **Motivación constante**: La gamificación y recompensas deben ser accesibles sin saturar la interfaz
- **Accesibilidad e inclusión**: Diseño amigable para usuarios de todas las edades y dispositivos
- **Fluidez narrativa**: El flujo de usuario (buscar → unirse/crear → compartir → completar → recompensar) debe ser intuitivo

## Paleta de Color

### Modo Claro

**Primario**
- `Primary-50`: `#E8F4FF`
- `Primary-100`: `#C4E1FF`
- `Primary-500`: `#0078D4` (azul corporativo, botones, links principales)
- `Primary-700`: `#005A9E` (hover, estados activos)
- `Primary-900`: `#003D6B` (texto de alta importancia)

**Superficies**
- `Surface-0`: `#FFFFFF` (fondo primario)
- `Surface-50`: `#F9F9F9` (fondos secundarios, tarjetas)
- `Surface-100`: `#F0F0F0` (divisores, bordes sutiles)

**Neutrales**
- `Neutral-600`: `#616161` (texto secundario)
- `Neutral-700`: `#424242` (texto primario)
- `Neutral-900`: `#212121` (texto de máximo contraste)

**Semánticos**
- `Success-500`: `#16A34A` (viajes completados, recompensas, confirmaciones)
- `Warning-500`: `#EA580C` (alertas, pasos faltantes)
- `Error-500`: `#DC2626` (errores, cancelaciones)
- `Info-500`: `#0891B2` (información contextual, desafíos activos)

### Modo Oscuro

**Primario**
- `Primary-50`: `#001D40`
- `Primary-500`: `#4DA3FF` (azul claro, botones, links)
- `Primary-700`: `#80BFFF`
- `Primary-900`: `#E3F2FF`

**Superficies**
- `Surface-0`: `#121212` (fondo primario)
- `Surface-50`: `#1E1E1E` (fondos secundarios, tarjetas)
- `Surface-100`: `#2A2A2A` (divisores, bordes sutiles)

**Neutrales**
- `Neutral-600`: `#BDBDBD` (texto secundario)
- `Neutral-700`: `#E0E0E0` (texto primario)
- `Neutral-900`: `#F5F5F5` (texto de máximo contraste)

**Semánticos**
- `Success-500`: `#4ADE80` (viajes completados, recompensas)
- `Warning-500`: `#FB923C` (alertas)
- `Error-500`: `#FF6B6B` (errores)
- `Info-500`: `#22D3EE` (información contextual)

## Tipografía

### Familias de Fuente

- **Display**: `Inter`, `Segoe UI`, sans-serif (titulares, branding)
- **Texto**: `Roboto`, `Inter`, `-apple-system`, sans-serif (cuerpo, UI)
- **Monoespaciada**: `Roboto Mono`, `Courier New` (costos, códigos de viaje)

### Escala Tipográfica

| Nivel | Tamaño | Peso | Línea | Uso |
|-------|--------|------|-------|-----|
| Display 1 | 32px | 700 | 40px | Títulos principales, hero |
| Display 2 | 28px | 600 | 36px | Títulos de secciones |
| Heading 1 | 24px | 600 | 32px | Encabezados de modal, tarjeta |
| Heading 2 | 20px | 600 | 28px | Subtítulos, nombres de viaje |
| Body Large | 16px | 400 | 24px | Texto principal, descripciones |
| Body Regular | 14px | 400 | 20px | Cuerpo estándar, formularios |
| Body Small | 12px | 400 | 16px | Labels, ayuda contextual |
| Caption | 11px | 500 | 16px | Metadatos, timestamps |

## Espaciado (Spacing Scale)

```
2px   (xs)  - Espacios muy compactos
4px   (sm)  - Espacios dentro de componentes
8px   (md)  - Espacios estándar entre elementos
12px  (lg)  - Espacios entre grupos
16px  (xl)  - Espacios entre secciones
24px  (2xl) - Espacios grandes entre bloques
32px  (3xl) - Espacios muy grandes (secciones)
48px  (4xl) - Espacios principales (layouts)
```

## Densidad de Interfaz (Equilibrada)

### Espaciado Interno de Componentes

- **Botones**: Padding vertical 12px, horizontal 16px
- **Tarjetas**: Padding 16px (interior), margen 8px (exterior)
- **Inputs**: Padding 12px horizontal, 10px vertical, alto total 44px
- **Chips/Tags**: Padding 8px horizontal, 6px vertical
- **Listas**: Gap entre ítems 8px, padding 12px por ítem

### Grilla y Layout

- **Desktop**: Grilla de 12 columnas, máximo ancho 1200px
- **Tablet**: Grilla de 8 columnas, margen 16px
- **Mobile**: Grilla de 4 columnas, margen 12px
- **Gutter**: 16px entre columnas

## Tokens de Diseño

### Border Radius

- `radius-sm`: 4px (inputs, pequeños componentes)
- `radius-md`: 8px (tarjetas, botones, modales)
- `radius-lg`: 12px (elementos destacados)
- `radius-xl`: 16px (fondos grandes, hero)
- `radius-full`: 9999px (avatares, badges circulares)

### Sombras (Modo Claro)

- `shadow-sm`: `0 1px 2px rgba(0, 0, 0, 0.05)` (sutiles, estados hover)
- `shadow-md`: `0 4px 6px rgba(0, 0, 0, 0.1)` (tarjetas estándar)
- `shadow-lg`: `0 10px 15px rgba(0, 0, 0, 0.1)` (modales, popovers)
- `shadow-xl`: `0 20px 25px rgba(0, 0, 0, 0.15)` (elementos flotantes, elevados)

### Sombras (Modo Oscuro)

- `shadow-sm`: `0 1px 2px rgba(0, 0, 0, 0.3)` (sutiles)
- `shadow-md`: `0 4px 6px rgba(0, 0, 0, 0.4)` (tarjetas)
- `shadow-lg`: `0 10px 15px rgba(0, 0, 0, 0.5)` (modales)
- `shadow-xl`: `0 20px 25px rgba(0, 0, 0, 0.6)` (elevados)

### Transiciones

- `transition-fast`: 150ms ease-in-out (hover, estados)
- `transition-standard`: 300ms ease-in-out (cambios de vista)
- `transition-slow`: 500ms ease-in-out (animaciones narrativas, recompensas)

### Elevación (Z-index)

- `z-base`: 0
- `z-dropdown`: 100
- `z-sticky`: 200
- `z-modal-backdrop`: 300
- `z-modal`: 400
- `z-toast`: 500
- `z-tooltip`: 600

## Componentes Clave

### Botones

- **Primary**: Fondo `Primary-500`, texto blanco, 44px altura mínima
- **Secondary**: Borde `Primary-500`, texto `Primary-500`, fondo transparente
- **Success**: Fondo `Success-500` (para confirmar viaje)
- **Disabled**: Opacidad 50%, no interactivo

### Tarjeta de Viaje

- Padding 16px, radius-md, shadow-md
- Encabezado: origen → destino (tipografía Body Large)
- Metadata: hora, duración, distancia (Body Small, `Neutral-600`)
- Costo total destacado en `Primary-500`, 20px peso 600
- Recompensas/puntos en esquina (badge `Success-500`)
- CTA: "Unirme" o "Ver detalles"

### Divisor de Gastos

- Tabla clara con personas, costo individual, estado de pago
- Deuda/saldo en `Success-500` o `Warning-500` según corresponda
- Cálculo visible paso a paso, con nota de "comisión RutaMate" si aplica

### Indicador de Recompensas

- Barra de progreso circular o lineal mostrando puntos acumulados
- Color `Info-500` para desafíos activos
- Badge de suscripción Premium con fondo `Primary-700`, texto blanco

### Estados Vacíos

- Ícono representativo (ruta, personas, recompensa)
- Texto descriptivo en `Neutral-700` (claro) o `Neutral-600` (oscuro)
- CTA secundario para explorar opciones

### Notificaciones (Toast)

- Ancho máximo 400px, padding 16px
- Éxito: fondo `Success-500`, texto blanco
- Error: fondo `Error-500`, texto blanco
- Info: fondo `Info-500`, texto `Surface-0`
- Auto-dismiss en 4 segundos, manual con icono cerrar