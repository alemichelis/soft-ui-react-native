# Travesía

App móvil de viajes hecha con React Native y Expo. Sirve para descubrir destinos, ver experiencias, leer guías y guardar favoritos.

## Funcionalidades

- **Explorar**: búsqueda por destino o país (ignora acentos), filtros por categoría, carrusel de destinos populares, experiencias recomendadas y una grilla con el resto de los destinos.
- **Detalle de destino**: datos clave (mejor época, clima, duración), descripción, imperdibles, experiencias y una barra de reserva fija abajo.
- **Guías**: artículos filtrables por categoría. Cada guía tiene su detalle y sugerencias para seguir leyendo.
- **Favoritos**: se marcan con el corazón en cualquier tarjeta y se guardan en el dispositivo.
- **Perfil**: estadísticas, viajes realizados, preferencias y cierre de sesión.
- **Ingreso y registro**: formularios con validación y mensajes de error.

Los datos son de ejemplo (`src/data`) y no hay backend. Por eso el login y la reserva solo simulan el flujo.

## Cómo correrla

```bash
npm install --legacy-peer-deps
npx expo start        # escaneá el QR con Expo Go (SDK 48)
npx expo start --web  # versión web en http://localhost:19006
```

En web, cada pantalla tiene su URL: `/guias`, `/favoritos`, `/perfil`, `/destino/kioto`, `/guia/comer-buenos-aires`.

## Estructura

```
App.tsx                 carga de fuentes, splash y providers
src/
  theme/                tokens de diseño: colores, tipografía, espaciado, radios, sombras
  components/           componentes de UI reutilizables
  screens/              una pantalla por archivo
  navigation/           stack + pestañas, tipos de rutas y URLs para web
  state/                sesión y favoritos (Context + AsyncStorage)
  data/                 destinos, experiencias, guías y usuario de ejemplo
  utils/format.ts       formato de precios, fechas y números en español
```

Todos los colores y estilos de texto salen de `src/theme`. Para cambiar la identidad visual, basta con editar ese archivo.

## Créditos

Basada en [Soft UI React Native](https://github.com/creativetimofficial/soft-ui-react-native) de Creative Tim, con licencia MIT (ver `LICENSE.md`). Fotos de [Unsplash](https://unsplash.com). Tipografía [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans).
