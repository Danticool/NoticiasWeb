# ⚡ Checklist Rápido de Depuración

## 1. ¿El servidor backend está corriendo?

```powershell
# En Terminal 1
cd backend
npm start

# Deberías ver:
# ✅ Servidor ejecutándose en http://localhost:5000
```

**Si no:**
- ¿Está instalado Node.js? → `node -v`
- ¿Están instaladas las dependencias? → `npm install`
- ¿Hay error de puertos? → Cambia PORT en `.env`

## 2. ¿El frontend está corriendo?

```powershell
# En Terminal 2
cd frontend
npm run dev

# Deberías ver:
# Local: http://localhost:5173/
```

**Si no:**
- ¿Están instaladas las dependencias? → `npm install`
- ¿Puerto 5173 está en uso? → Matalo o usa otro

## 3. Prueba rápida de API

```powershell
# En cualquier terminal
Invoke-RestMethod -Uri "http://localhost:5000/api/location" -Method POST
```

**Si funciona ves:**
```json
{
  "success": true,
  "data": {
    "country": "Colombia",
    "country_code": "CO",
    "ip": "::1"
  }
}
```

**Si no funciona:**
- ❌ `Connection refused` → Backend no está corriendo
- ❌ `404 Not Found` → Ruta no existe
- ❌ `500 Error` → API keys inválidas

## 4. Mira la Consola del Navegador

**Pasos:**
1. Abre `http://localhost:5173`
2. Presiona **F12**
3. Ve a pestaña **Console**
4. Busca mensajes con estos prefijos:

```
✅ Significa que todo está bien
❌ Significa que hay un error
🔵 Significa que hay una petición HTTP
```

**Errores comunes:**
- `Failed to fetch` → Backend no responde
- `CORS policy` → Backend sin CORS (pero ya está configurado)
- `404 /api/location` → Ruta incorrecta

## 5. Abre DevTools Network Tab

**Pasos:**
1. F12 → **Network** tab
2. Recarga la página (F5)
3. Busca peticiones a `localhost:5000`
4. Haz click en cada una para ver:
   - Status: 200 = OK, 404 = No found, 500 = Error server
   - Response: Qué retorna el servidor

**Qué deberías ver:**
```
POST /api/location     ← Status: 200
GET  /api/news/local   ← Status: 200
```

## 6. Revisa el Backend Terminal

**Deberías ver logs como:**
```
🔵 POST /api/location
  🌐 IP detectada: ::1
  📍 Detectando ubicación...
  ✅ País detectado: Colombia (CO)
  ✓ Respuesta: Colombia (CO)

🔵 GET /api/news/local
  📍 País: CO, Tamaño: 20
  📡 Buscando noticias...
  ✅ Noticias encontradas: 20
  ✓ Respuesta: 20 artículos
```

**Si ves:**
- `❌ Error al obtener noticias` → API key inválida
- `NEWS_API_KEY: ✗ NO CONFIGURADA` → Falta variable `.env`

## 7. Verificar API Keys

```powershell
# En carpeta backend
cat .env

# Deberías ver:
PORT=5000
NEWS_API_KEY=e3ea1198f27445a28224c4a08c386868  ← Debe haber valor
GEO_API_KEY=b1ed4b9120054feebd301efdd09cf0f9   ← Debe haber valor
NODE_ENV=development
```

**Si falta algo:**
- Obtén API key en: https://newsapi.org/register
- Edita `backend/.env` y reinicia servidor

## 8. Script de Test Completo

```powershell
# En raíz del proyecto
.\TEST_API.ps1

# Te mostrará:
# - Si ubicación se detecta
# - Si noticias se obtienen
# - Cuántas noticias hay
# - Primera noticia de ejemplo
```

## 🎯 Orden de Checklist:

1. ✅ Backend corriendo
2. ✅ Frontend corriendo
3. ✅ API keys en `.env`
4. ✅ Petición a `/api/location` funciona
5. ✅ Petición a `/api/news/local` funciona
6. ✅ Console del navegador sin errores
7. ✅ Network tab muestra status 200
8. ✅ Aparecen noticias en pantalla

## 💡 Pro Tips:

- **Reinicia todo:** A veces Ctrl+C + `npm start` de nuevo lo arregla
- **Limpia caché:** Ctrl+Shift+Del en navegador
- **Mira los logs:** Los logs te dicen exactamente qué está pasando
- **Aísla problemas:** ¿Es frontend o backend? Test `/api/location` primero

## 🚀 Si todo funciona:

```
✅ Ubicación detectada
✅ Noticias en endpoint
✅ Frontend conectado
✅ Noticias en pantalla

🎉 ¡ÉXITO!
```

---

**Tip Final:** Si no entiendes un error, búscalo en Google + tu mensaje de error exacto. Es probable que otros hayan tenido el mismo problema.
