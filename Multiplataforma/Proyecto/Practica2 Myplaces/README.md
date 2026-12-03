# MyPlaces

Aplicación móvil hecha con **React Native + Expo (JavaScript)** para consultar, añadir y guardar lugares de interés. Usa **Expo Router** para la navegación.

## Requisitos

- Node.js 18 o superior y npm
- Un entorno de prueba, uno de estos:
  - Móvil con la app **Expo Go** (móvil y ordenador en la misma red wifi)
  - Emulador de Android Studio o simulador de iOS (En mi caso web)

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar el servidor de desarrollo
npx expo start
```

Después, escanear el QR con Expo Go (o pulsar `a` para abrir el emulador de Android). Si hay problemas de caché: `npx expo start -c`.

Dependencias principales (instaladas con `npx expo install`):

- `expo-router`: navegación
- `@react-native-async-storage/async-storage`: persistencia local
- `expo-location`: ubicación y permisos
- `@react-native-community/netinfo`: estado de la conexión

## Estructura del proyecto

```
app/
├── _layout.jsx        Navegación (Stack) y proveedor de datos
├── index.jsx          Pantalla principal: lista de lugares
├── afegir.jsx         Formulario para añadir un lugar
├── descobreix.jsx     Pantalla "Descubre": consulta a la API
└── detall/[id].jsx    Detalle de un lugar (por identificador)
components/
├── PlaceCard.jsx      Tarjeta reutilizable (Home y Descubre)
└── NetworkBanner.jsx  Indicador de estado de conexión
context/
└── PlacesContext.js   Estado global de lugares + AsyncStorage
data/
└── llocs.js           Datos de prueba iniciales
```

## Funcionalidades

| Apartado | Funcionalidad | Dónde |
|---|---|---|
| A | Lista de lugares, pantalla de detalle, navegación con `id` por lugar y componente reutilizable | `index.jsx`, `detall/[id].jsx`, `PlaceCard.jsx` |
| B | Formulario con nombre y descripción. Un nombre vacío no se puede guardar, se muestra un error y hay botón para volver a la lista | `afegir.jsx` |
| C | Persistencia con AsyncStorage. Los lugares se recuperan al reiniciar, se pueden eliminar y la lista vacía muestra un mensaje | `PlacesContext.js`, `detall/[id].jsx` |
| D | Pantalla "Descubre" con `fetch` a una API pública, con estados de carga, error y lista vacía | `descobreix.jsx` |
| E | Botón "Utilizar mi ubicación": pide permiso y muestra las coordenadas. Si se deniega, se muestra un mensaje y el resto de la app sigue funcionando | `afegir.jsx` |
| F | Estado de conexión y tipo de red con NetInfo. Sin conexión, no se hacen consultas remotas y se muestra un aviso | `NetworkBanner.jsx`, `descobreix.jsx` |

### Datos de prueba

La primera vez que se abre la app (sin datos guardados) se cargan 3 lugares de ejemplo desde `data/llocs.js`. A partir de ahí manda lo guardado en AsyncStorage, de modo que se pueden eliminar todos y la lista queda vacía.

### Ampliación voluntaria incluida

- Las coordenadas se guardan junto con cada lugar (desde el formulario o desde "Descubre") y se muestran en el detalle.

## API utilizada

**Open-Meteo Geocoding API**: https://open-meteo.com/en/docs/geocoding-api

- Pública, sin clave ni credenciales.
- Ejemplo de consulta: `https://geocoding-api.open-meteo.com/v1/search?name=Palma&count=10`
- Devuelve nombre, región, país y coordenadas. Si no hay resultados, la respuesta no incluye el campo `results`, y la app lo trata como lista vacía.

## Pruebas

Entorno de prueba: _(completar: por ejemplo, "Expo Go en Android 14, móvil real")_

| # | Caso | Cómo se probó | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Creación | Pulsar "Añadir lugar", escribir un nombre y una descripción, y guardar | El lugar aparece en la lista y se puede abrir su detalle | _(completar)_ |
| 2 | Reinicio | Con lugares creados, cerrar Expo Go por completo y volver a abrir el proyecto | Los lugares siguen en la lista | _(completar)_ |
| 3 | Ausencia de datos | Eliminar todos los lugares desde el detalle; además, buscar "zzzqqq" en Descubre | Mensaje de lista vacía en Home; "No se han encontrado resultados" en Descubre | _(completar)_ |
| 4 | Error de red | Activar modo avión y pulsar "Buscar" en Descubre | El banner muestra "Sin conexión", se muestra un mensaje de error y no se hace la consulta ni se cuelga la app | _(completar)_ |
| 5 | Permiso denegado | Pulsar "Utilizar mi ubicación" y elegir "No permitir" | Mensaje de permiso denegado y el resto de la app sigue usable | _(completar)_ |

Prueba adicional: guardar un nombre vacío (o solo espacios) debe mostrar "El nombre no puede estar vacío." y no guardar nada.

## Limitaciones

- Probado solo en _(completar: Expo Go con Android / emulador...)_. No se ha probado en otras plataformas.
- No se ha generado APK.
- No se ha probado con sensores físicos (acelerómetro).
- Los lugares se guardan solo en el dispositivo; no hay sincronización ni copia en la nube.
- Al tocar un resultado de "Descubre" no se evitan duplicados: se puede guardar el mismo lugar varias veces.
- Si se borra la caché o los datos de Expo Go, los datos guardados se pierden y vuelven a cargarse los 3 lugares de prueba.
