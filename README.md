# Cirkula Stores

App móvil para explorar tiendas cercanas a la ubicación del usuario, construida con React Native y TypeScript.

---

## ¿Qué hace la app?

- Solicita permiso de ubicación al usuario al iniciar
- Detecta las coordenadas GPS y las convierte en una dirección legible (distrito y ciudad)
- Consulta la API con la ubicación para obtener las tiendas más cercanas
- Muestra cada tienda con imagen de banner, nombre, distancia, horario y estado (abierto/cerrado)
- Si no hay permiso de ubicación, carga con coordenadas por defecto (Lima, Perú)
- Permite refrescar la lista deslizando hacia abajo (pull to refresh)

---

## Stack

| Herramienta | Uso |
|---|---|
| React Native 0.84 | Framework mobile (Android / iOS) |
| TypeScript 5.8 | Tipado estático |
| Zustand | Estado global de la UI |
| React Navigation 7 | Navegación entre pantallas |
| Axios | Llamadas HTTP a la API |
| react-native-vector-icons | Iconos (MaterialIcons) |
| @react-native-community/geolocation | Ubicación del dispositivo |
| OpenStreetMap Nominatim | Geocodificación inversa (coordenadas → dirección) |
| react-native-config | Variables de entorno |

---

## Arquitectura

El proyecto sigue una **arquitectura hexagonal** con separación clara de responsabilidades:

```
src/
├── domain/
│   ├── entities/
│   │   └── Store.ts               # Interfaz de la entidad tienda
│   └── repositories/
│       └── IStoreRepository.ts    # Contrato del repositorio
│
├── application/
│   └── usecases/
│       └── GetStoresUseCase.ts    # Lógica de negocio
│
├── infrastructure/
│   ├── config/
│   │   └── env.ts                 # Variables de entorno
│   └── repositories/
│       └── StoreRepository.ts     # Implementación con Axios
│
└── presentation/
    ├── screens/
    │   └── StoreListScreen.tsx    # Pantalla principal
    ├── components/
    │   ├── StoreCard.tsx          # Tarjeta de cada tienda
    │   └── ErrorView.tsx          # Vista de error con reintento
    ├── hooks/
    │   └── useLocation.ts         # Hook de geolocalización
    └── store/
        └── useStoreStore.ts       # Estado global con Zustand
```

---

## Requisitos

- Node >= 22.11.0
- JDK 17
- Android Studio con emulador configurado (o dispositivo físico con USB debugging)
- Variables de entorno de React Native configuradas ([guía oficial](https://reactnative.dev/docs/set-up-your-environment))

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd cirkula

# 2. Instalar dependencias
npm install
```

---

## Configuración

Crea un archivo `.env` en la raíz del proyecto:

```env
API_BASE_URL=http://10.0.2.2:5050
APP_ENV=development
```

> `10.0.2.2` es la IP del localhost visto desde el emulador de Android.
> Si usas dispositivo físico, reemplázala por la IP local de tu máquina (ej: `192.168.1.x`).

---

## Correr la app

```bash
# Terminal 1 — iniciar Metro
npm start

# Terminal 2 — compilar y correr en Android
npm run android
```

---

## API esperada

La app consume el siguiente endpoint:

```
GET /api/stores?latitude=-12.0737&longitude=-77.0527
```

Respuesta esperada:

```json
{
  "stores": [
    {
      "id": 1,
      "name": "Tienda Centro",
      "bannerUrl": "https://...",
      "latitude": -12.07,
      "longitude": -77.05,
      "openTime": "09:00",
      "closeTime": "21:00",
      "distanceInKm": 0.5,
      "isOpen": true
    }
  ]
}
```

> Las imágenes del banner deben estar en formato **PNG o JPG**. El formato SVG no es compatible con React Native Image de forma nativa.

---

## Permisos Android

Declarados en `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

---

## Variables de entorno disponibles

| Variable | Descripción | Default |
|---|---|---|
| `API_BASE_URL` | URL base de la API | `http://10.0.2.2:5050` |
| `APP_ENV` | Entorno de ejecución | `development` |
