#!/bin/bash

echo "🔍 Probando endpoints de NoticiasWeb API"
echo "========================================"
echo ""

# Test 1: Location
echo "📍 Test 1: Detectar ubicación"
echo "Comando: POST http://localhost:5000/api/location"
echo ""
curl -X POST http://localhost:5000/api/location \
  -H "Content-Type: application/json" \
  -d '{}' \
  -w "\nStatus: %{http_code}\n" \
  -s | python3 -m json.tool 2>/dev/null || curl -X POST http://localhost:5000/api/location -H "Content-Type: application/json" -d '{}'
echo ""
echo "---"
echo ""

# Test 2: Local News
echo "📰 Test 2: Obtener noticias locales (Colombia)"
echo "Comando: GET http://localhost:5000/api/news/local?country=CO&pageSize=5"
echo ""
curl -s "http://localhost:5000/api/news/local?country=CO&pageSize=5" | python3 -m json.tool 2>/dev/null | head -50 || curl -s "http://localhost:5000/api/news/local?country=CO&pageSize=5"
echo ""
echo "---"
echo ""

# Test 3: News by Category
echo "🏀 Test 3: Noticias por categoría (Deportes)"
echo "Comando: GET http://localhost:5000/api/news/category/deportes?pageSize=5"
echo ""
curl -s "http://localhost:5000/api/news/category/deportes?pageSize=5" | python3 -m json.tool 2>/dev/null | head -50 || curl -s "http://localhost:5000/api/news/category/deportes?pageSize=5"
echo ""
echo "---"
echo ""

# Test 4: Search
echo "🔍 Test 4: Búsqueda de noticias"
echo "Comando: GET http://localhost:5000/api/news/search?q=tecnologia&pageSize=5"
echo ""
curl -s "http://localhost:5000/api/news/search?q=tecnologia&pageSize=5" | python3 -m json.tool 2>/dev/null | head -50 || curl -s "http://localhost:5000/api/news/search?q=tecnologia&pageSize=5"
echo ""

echo "✅ Pruebas completadas"
