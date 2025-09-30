# Vitest + Postgres (Integración real)

Proyecto de ejemplo para **pruebas de integración con Vitest** conectando a una instancia real de **Postgres**.

## Requisitos
- Node.js 20+
- Docker Desktop (o Postgres instalado localmente)

## 1) Levantar Postgres
Con Docker Compose (recomendado):

```bash
docker compose up -d
# Verifica
docker ps
```

o con `docker run` directo:

```bash
docker volume create pgdata_vitest
docker run --name pg-vitest -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=vitest_db -p 5432:5432 -v pgdata_vitest:/var/lib/postgresql/data -d postgres:16
```

## 2) Variables de entorno
Copia `.env.example` a `.env` y ajusta si es necesario:
```
DATABASE_URL=postgres://postgres:postgres@localhost:5432/vitest_db
```

## 3) Instalar dependencias
```bash
npm i
```

## 4) Ejecutar tests de integración
```bash
# Modo watch interactivo
npx vitest

# Ejecución única (ideal para CI o para tu video)
npm run test:integration
```

Los tests crean la tabla si no existe y hacen `TRUNCATE` antes de cada prueba.

## 5) Estructura
```
src/
  db.js              # Pool de pg + helpers (init/reset/close)
  productsRepo.js    # Funciones reales: createProduct, getProducts, countProducts
tests/
  products.spec.js   # 3 pruebas de integración
sql/
  schema.sql         # Esquema mínimo (usado también por initDb())
vitest.config.js
.env.example
docker-compose.yml
```

## 6) Solución de problemas
- **EADDRINUSE 5432**: ya tienes Postgres corriendo. Cambia el puerto o detén el contenedor previo.
- **ECONNREFUSED**: espera 2–5s tras levantar Docker o revisa `DATABASE_URL`.
- **Permisos**: en Windows, ejecuta tu terminal como Administrador si hay problemas con volumenes.

## 7) GitHub (ejemplo)
```bash
git init
git add .
git commit -m "feat: demo vitest + postgres"
git branch -M main
git remote add origin <URL_DE_TU_REPO>
git push -u origin main
```

## 8) Qué mostrar en el video (≤ 3 min)
1. Abre `tests/products.spec.js` y explica brevemente las 3 pruebas.
2. Muestra Docker/pg corriendo (`docker ps`).
3. Ejecuta `npm run test:integration` y muestra el **PASS**.
4. Explica qué validaste: inserción real, listado real y conteo afectado en la base.
5. (Opcional) Conéctate con `psql` y ejecuta `SELECT * FROM products;` tras una prueba.

¡Listo!
