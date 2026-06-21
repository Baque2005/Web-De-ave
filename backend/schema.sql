-- schema.sql
-- Archivo generado automáticamente: ejemplo de DDL para las tablas usadas en esta app.
-- NOTA: Este archivo es un punto de partida. Para obtener el esquema exacto
-- de tu proyecto Supabase/Posgres, exporta el esquema desde Supabase (ver
-- instrucciones al final) o usa pg_dump con la cadena de conexión de la DB.

-- -----------------------------
-- Tabla: products
-- -----------------------------
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  species text NOT NULL,
  price numeric(10,2) NOT NULL DEFAULT 0,
  image text,
  tag text,
  description text,
  quantity integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Índices recomendados
CREATE INDEX IF NOT EXISTS products_tag_idx ON products(tag);
CREATE INDEX IF NOT EXISTS products_species_idx ON products(species);

-- -----------------------------
-- Tabla: admins
-- -----------------------------
CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- -----------------------------
-- Otros objetos / notas
-- -----------------------------
-- Si usas autenticación y storage de Supabase, los objetos de auth y storage
-- pueden vivir en esquemas gestionados por Supabase (p. ej. auth, storage) y
-- no aparecen en este archivo.

-- -----------------------------
-- Cómo extraer el esquema real desde Supabase
-- -----------------------------
-- Opción A — desde la consola web de Supabase:
-- 1. Ve a https://app.supabase.com/ y selecciona tu proyecto.
-- 2. En el menú lateral, abre "SQL" → "Editor".
-- 3. Para ver el DDL de una tabla concreta ejecuta:
--    \dx -- (muestra extensiones)
--    -- o para obtener la definición de una tabla:
--    SELECT pg_get_tabledef('public.products'::regclass);
--    -- (pg_get_tabledef puede no estar disponible; alternativa: usar pg_dump abajo)
-- 4. En "Settings" o en la sección de Backups/Backups export puedes encontrar opciones
--    para generar un SQL dump del proyecto.

-- Opción B — usando pg_dump (recomendado para obtener todo el esquema):
-- Requiere la cadena de conexión (host, port, user, password, dbname). Ejemplo:
--
-- pg_dump --schema-only --no-owner --format=p --dbname="postgresql://user:password@db.host.supabase.co:5432/postgres" > supabase_schema.sql
--
-- Opciones útiles:
--   --schema-only       : solo el esquema (sin datos)
--   --no-owner          : evita incluir OWNER lines
--   --disable-triggers  : evita triggers en el dump
--
-- Opción C — desde la CLI de Supabase (si la tienes):
-- 1. Instala la CLI: https://supabase.com/docs/guides/cli
-- 2. Conéctate y usa comandos de backup/export según la documentación.

-- Si quieres, puedo:
-- - Ejecutar un comando `pg_dump` aquí si me proporcionas (de forma segura) la
--   cadena de conexión o me pides que lo haga en tu entorno.
-- - Intentar generar un DDL más completo a partir de las tablas detectadas en
--   el código (puedo intentar inferir tipos adicionales).

-- Fin de schema.sql
