# Script para probar los endpoints de NoticiasWeb API
# Ejecutar: .\TEST_API.ps1

Write-Host "🔍 Probando endpoints de NoticiasWeb API" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Location
Write-Host "📍 Test 1: Detectar ubicación" -ForegroundColor Yellow
Write-Host "Comando: POST http://localhost:5000/api/location" -ForegroundColor Gray
Write-Host ""
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/location" -Method POST -ContentType "application/json" -Body "{}"
    $response | ConvertTo-Json | Write-Host -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}
Write-Host ""
Write-Host "---" -ForegroundColor Gray
Write-Host ""

# Test 2: Local News
Write-Host "📰 Test 2: Obtener noticias locales (Colombia)" -ForegroundColor Yellow
Write-Host "Comando: GET http://localhost:5000/api/news/local?country=CO&pageSize=5" -ForegroundColor Gray
Write-Host ""
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/news/local?country=CO&pageSize=5" -Method GET
    Write-Host "✅ Noticias obtenidas: $($response.data.articles.Count) artículos" -ForegroundColor Green
    Write-Host "Total resultados: $($response.data.totalResults)" -ForegroundColor Green
    
    if ($response.data.articles.Count -gt 0) {
        Write-Host "`nPrimera noticia:" -ForegroundColor Cyan
        Write-Host "Título: $($response.data.articles[0].title)" -ForegroundColor White
        Write-Host "Fuente: $($response.data.articles[0].source.name)" -ForegroundColor White
    }
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}
Write-Host ""
Write-Host "---" -ForegroundColor Gray
Write-Host ""

# Test 3: News by Category
Write-Host "🏀 Test 3: Noticias por categoría (Deportes)" -ForegroundColor Yellow
Write-Host "Comando: GET http://localhost:5000/api/news/category/deportes?pageSize=5" -ForegroundColor Gray
Write-Host ""
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/news/category/deportes?pageSize=5" -Method GET
    Write-Host "✅ Noticias obtenidas: $($response.data.articles.Count) artículos" -ForegroundColor Green
    Write-Host "Total resultados: $($response.data.totalResults)" -ForegroundColor Green
    
    if ($response.data.articles.Count -gt 0) {
        Write-Host "`nPrimera noticia:" -ForegroundColor Cyan
        Write-Host "Título: $($response.data.articles[0].title)" -ForegroundColor White
        Write-Host "Fuente: $($response.data.articles[0].source.name)" -ForegroundColor White
    }
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}
Write-Host ""
Write-Host "---" -ForegroundColor Gray
Write-Host ""

# Test 4: Search
Write-Host "🔍 Test 4: Búsqueda de noticias" -ForegroundColor Yellow
Write-Host "Comando: GET http://localhost:5000/api/news/search?q=tecnologia&pageSize=5" -ForegroundColor Gray
Write-Host ""
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/news/search?q=tecnologia&pageSize=5" -Method GET
    Write-Host "✅ Noticias obtenidas: $($response.data.articles.Count) artículos" -ForegroundColor Green
    Write-Host "Total resultados: $($response.data.totalResults)" -ForegroundColor Green
    
    if ($response.data.articles.Count -gt 0) {
        Write-Host "`nPrimera noticia:" -ForegroundColor Cyan
        Write-Host "Título: $($response.data.articles[0].title)" -ForegroundColor White
        Write-Host "Fuente: $($response.data.articles[0].source.name)" -ForegroundColor White
    }
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "✅ Pruebas completadas" -ForegroundColor Green
