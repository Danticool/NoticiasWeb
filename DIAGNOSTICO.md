# 🔧 Guía de Diagnóstico - Problema de Noticias

Si no ves noticias en la aplicación, sigue estos pasos para diagnosticar el problema.

## 🔍 Paso 1: Verifica los logs del servidor backend

En la terminal del backend, deberías ver algo como:

```
✅ Servidor ejecutándose en http://localhost:5000
📚 API Base: http://localhost:5000/api
NEWS_API_KEY: ✓ Configurada
GEO_API_KEY: ✓ Configurada

🔵 POST /api/location
  🌐 IP detectada: ::1
  📍 Detectando ubicación para IP: ::1
  ✅ País detectado: Colombia (CO)
  ✓ Respuesta: Colombia (CO)

🔵 GET /api/news/local
  📍 País: CO, Tamaño: 20
  📡 Buscando noticias para país: CO
  ✅ Noticias encontradas: 20
  ✓ Respuesta: 20 artículos
```

**Si no ves estos mensajes:**
1. Reinicia el servidor backend: `npm start` en la carpeta `backend/`
2. Verifica que esté en `http://localhost:5000`

## 🔍 Paso 2: Verifica la consola del navegador (Frontend)

Abre DevTools con **F12** o **Click derecho → Inspeccionar → Console**

Deberías ver:

```
🔄 Obteniendo ubicación del usuario...
📍 Solicitando ubicación a: http://localhost:5000/api/location
✅ Respuesta de ubicación: {country: 'Colombia', country_code: 'CO', ip: '::1'}
🔄 Obteniendo noticias para: CO
📡 GET http://localhost:5000/api/news/local?country=CO&pageSize=20
✅ Response: {success: true, data: {articles: [...], totalResults: 38}}
```

**Si ves errores:**
- CORS error → Backend no está corriendo
- Network error → Verifica URL en `frontend/src/config/apiConfig.js`
- Unauthorized → API keys no válidas

## 🔍 Paso 3: Prueba manualmente los endpoints

### Opción A: PowerShell (Windows)
```powershell
# En la carpeta raíz del proyecto
.\TEST_API.ps1
```

### Opción B: Cmd/PowerShell manual
```powershell
# Test 1: Location
Invoke-RestMethod -Uri "http://localhost:5000/api/location" -Method POST | ConvertTo-Json

# Test 2: Local News
Invoke-RestMethod -Uri "http://localhost:5000/api/news/local?country=CO&pageSize=5" | ConvertTo-Json

# Test 3: Category News
Invoke-RestMethod -Uri "http://localhost:5000/api/news/category/deportes?pageSize=5" | ConvertTo-Json
```

## ❌ Problemas Comunes y Soluciones

### Problema: "0 noticias disponibles" o "No hay noticias"

**Causa 1: API Key inválida o expirada**
```bash
# Verifica en backend/.env
NEWS_API_KEY=tu_api_key_aqui  ❌ INCORRECTO
NEWS_API_KEY=e3ea1198f27445a28224c4a08c386868  ✅ CORRECTO
```
- Solución: Reemplaza con una API key válida de https://newsapi.org

**Causa 2: Backend no está respondiendo**
- Verifica que el servidor backend esté corriendo en `http://localhost:5000`
- Logs esperados: `✅ Servidor ejecutándose en http://localhost:5000`

**Causa 3: Frontend no puede conectar con backend**
- Abre DevTools → Network → filtra por `news/local`
- Verifica que veas una petición y revisa el response
- Si ves `Failed to fetch` → backend no está corriendo

**Causa 4: NewsAPI retorna error 401**
- Significa: API key inválida
- Solución: Obtén una nueva key en https://newsapi.org/register

**Causa 5: NewsAPI retorna error 426**
- Significa: Plan gratuito con límites alcanzados
- Solución: Espera hasta mañana o actualiza tu plan

### Problema: Error CORS

**Síntoma:** En consola ves `Access to XMLHttpRequest blocked by CORS policy`

**Solución:**
1. Verifica que el backend tenga CORS habilitado (ya está en `server.js`)
2. Reinicia el backend: `npm start`
3. Limpia caché del navegador: Ctrl+Shift+Del

### Problema: "Cannot GET /api/news/local"

**Causa:** Rutas no están configuradas correctamente

**Solución:**
1. Verifica `backend/src/routes/newsRoutes.js` existe
2. Verifica `backend/src/server.js` importa las rutas:
   ```javascript
   app.use('/api/news', newsRoutes);
   ```
3. Reinicia el servidor

## 📊 Checklist de Diagnóstico

- [ ] Backend corre en `http://localhost:5000`
- [ ] Frontend corre en `http://localhost:5173`
- [ ] API keys están configuradas en `backend/.env`
- [ ] No hay errores CORS en console del navegador
- [ ] Los logs del backend muestran peticiones
- [ ] `TEST_API.ps1` retorna resultados exitosos

## 🆘 Si nada funciona:

1. **Verifica conexión:**
   ```powershell
   # Abre una terminal PowerShell
   Test-NetConnection localhost -Port 5000
   ```
   Deberías ver: `TcpTestSucceeded : True`

2. **Revisa todos los logs:**
   - Terminal backend: ¿Hay errores?
   - Console navegador (F12): ¿Hay errores?
   - Terminal frontend: ¿Hay errores de build?

3. **Reinicia todo:**
   ```powershell
   # Terminal 1 (Backend)
   cd backend
   npm start

   # Terminal 2 (Frontend)
   cd frontend
   npm run dev
   ```

4. **Limpia cache:**
   - Frontend: Ctrl+Shift+Del en navegador
   - Backend: Mata el proceso (Ctrl+C) y reinicia

5. **Verifica Variables de Entorno:**
   ```bash
   # En backend, verifica que NODE_ENV está definido
   echo $env:NODE_ENV  # PowerShell
   ```

## 📞 Información de Contacto de APIs

- **NewsAPI:** https://newsapi.org/docs
  - Límite: 100 peticiones/día en plan gratuito
  - Respuesta tarda 1-2 segundos

- **IPGeolocation:** https://ipgeolocation.io/documentation.html
  - Límite: 30,000 peticiones/mes en plan gratuito

---

**Última actualización:** Dic 11, 2025

Si aún tienes problemas, proporciona:
1. Screenshot de los logs del backend
2. Screenshot de la consola del navegador (F12)
3. El error exacto que ves
