-- =====================================================================
-- JAYA COFFEE APP · FASE 1 (MVP) · Estructura de datos para Supabase
-- Cómo usarlo: Supabase > SQL Editor > New query > pega todo > Run
-- Textos traducibles en formato jsonb: {"es": "...", "fr": "...", "en": "..."}
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. PERFILES · un perfil por usuario registrado (se crea solo al registrarse)
-- ---------------------------------------------------------------------
create table public.perfiles (
  id               uuid primary key references auth.users(id) on delete cascade,
  nombre           text,
  pais             text,                       -- código ISO: 'FR', 'ES'...
  idioma           text default 'es',          -- 'es', 'fr', 'en'...
  ciudad           text,
  -- Test de paladar
  notas_favoritas  text[] default '{}',        -- ej. {'floral','afrutado','chocolate'}
  procesos_favoritos text[] default '{}',      -- ej. {'lavado','natural','honey'}
  metodos          text[] default '{}',        -- ej. {'v60','espresso','aeropress'}
  nivel            text check (nivel in ('principiante','aficionado','experto')),
  created_at       timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 2. TOSTADORES
-- ---------------------------------------------------------------------
create table public.tostadores (
  id               uuid primary key default gen_random_uuid(),
  nombre           text not null,
  pais             text,
  ciudad           text,
  web              text,
  descripcion      jsonb default '{}',
  logo_url         text,
  paises_envio     text[] default '{}',        -- a qué países envía: {'FR','ES','BE'}
  activo           boolean default true,
  created_at       timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 3. CAFÉS · los cafés de cada tostador (base del escáner y del futuro catálogo)
-- ---------------------------------------------------------------------
create table public.cafes (
  id               uuid primary key default gen_random_uuid(),
  tostador_id      uuid references public.tostadores(id) on delete cascade,
  nombre           text not null,
  pais_origen      text,
  region           text,
  productor        text,
  variedad         text,
  proceso          text,                       -- lavado, natural, honey, anaeróbico...
  tueste           text check (tueste in ('claro','medio','oscuro')),
  notas_cata       text[] default '{}',
  metodo_ideal     text check (metodo_ideal in ('filtro','espresso','ambos')),
  url_compra       text,                       -- fase 2: enlace de afiliación
  activo           boolean default true,
  created_at       timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 4. CAFETERÍAS · Guía Jaya (sello: sí o no, 12 criterios)
-- ---------------------------------------------------------------------
create table public.cafeterias (
  id                  uuid primary key default gen_random_uuid(),
  nombre              text not null,
  direccion           text,
  ciudad              text,
  pais                text,
  lat                 double precision,
  lng                 double precision,
  web                 text,
  instagram           text,
  horario             jsonb default '{}',
  fotos               text[] default '{}',
  resena              jsonb default '{}',      -- tu reseña, traducible
  tiene_filtro        boolean default false,   -- para los filtros de la app
  vende_cafe          boolean default false,
  tostador_id         uuid references public.tostadores(id),  -- si tuesta o trabaja con uno
  sello               boolean default false,   -- solo se muestran las que tienen sello
  fecha_verificacion  date,
  proxima_revision    date,
  colaboracion_jaya   boolean default false,   -- transparencia: se declara en la ficha
  created_at          timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 5. BOLSAS · cada bolsa que el usuario registra con foto (colección + Wrapped)
-- ---------------------------------------------------------------------
create table public.bolsas (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users(id) on delete cascade default auth.uid(),
  cafe_id          uuid references public.cafes(id),   -- si la IA lo reconoce en la base
  foto_url         text,
  -- Datos leídos por la IA (o corregidos por el usuario)
  tostador_texto   text,
  nombre_cafe      text,
  pais_origen      text,
  proceso          text,
  variedad         text,
  notas_cata       text[] default '{}',
  peso_g           integer default 250,
  fecha_tueste     date,
  fecha_apertura   date default current_date,
  fecha_terminada  date,                       -- cuando la termina: suma al consumo anual
  valoracion       smallint check (valoracion between 1 and 10),
  favorito         boolean default false,
  created_at       timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 6. RECETAS · cuaderno de preparación
-- ---------------------------------------------------------------------
create table public.recetas (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users(id) on delete cascade default auth.uid(),
  bolsa_id         uuid references public.bolsas(id) on delete set null,
  metodo           text not null,              -- v60, chemex, aeropress, espresso...
  dosis_g          numeric(5,1),
  agua_g           numeric(6,1),
  ratio            numeric(4,1) generated always as (round(agua_g / nullif(dosis_g, 0), 1)) stored,
  temperatura_c    smallint,
  molino           text,
  molienda         text,                       -- clics o número del molino
  tiempo_s         integer,
  -- Sensaciones (1 a 5)
  acidez           smallint check (acidez between 1 and 5),
  dulzor           smallint check (dulzor between 1 and 5),
  cuerpo           smallint check (cuerpo between 1 and 5),
  amargor          smallint check (amargor between 1 and 5),
  sensaciones      text,
  valoracion       smallint check (valoracion between 1 and 10),
  sugerencia_ia    text,                       -- consejo del asistente para la próxima
  created_at       timestamptz default now()
);

-- ---------------------------------------------------------------------
-- 7. GUÍAS DE PREPARACIÓN · contenido editorial (tú lo cargas)
-- ---------------------------------------------------------------------
create table public.guias_preparacion (
  id               uuid primary key default gen_random_uuid(),
  metodo           text not null,
  titulo           jsonb not null default '{}',
  dificultad       text check (dificultad in ('facil','media','avanzada')),
  dosis_g          numeric(5,1),
  agua_g           numeric(6,1),
  temperatura_c    smallint,
  molienda         jsonb default '{}',         -- descripción traducible: "como sal fina"
  tiempo_total_s   integer,
  pasos            jsonb default '[]',         -- [{"s":0,"texto":{"es":"Vierte 50 g"}}...]  (s = segundo)
  video_url        text,
  orden            smallint default 0,
  publicada        boolean default true
);

-- ---------------------------------------------------------------------
-- 8. ESCANEOS · registro para limitar el uso de la IA (coste) a 20 fotos/día por usuario
-- ---------------------------------------------------------------------
create table public.escaneos (
  id               bigint generated always as identity primary key,
  user_id          uuid not null references auth.users(id) on delete cascade default auth.uid(),
  created_at       timestamptz default now()
);

-- =====================================================================
-- SEGURIDAD (Row Level Security)
-- Contenido público: todo el mundo lo lee; solo tú lo editas desde el panel.
-- Datos del usuario: cada uno ve y edita solo lo suyo.
-- =====================================================================
alter table public.perfiles          enable row level security;
alter table public.tostadores        enable row level security;
alter table public.cafes             enable row level security;
alter table public.cafeterias        enable row level security;
alter table public.bolsas            enable row level security;
alter table public.recetas           enable row level security;
alter table public.guias_preparacion enable row level security;
alter table public.escaneos          enable row level security;

create policy "lectura publica" on public.tostadores        for select using (activo);
create policy "lectura publica" on public.cafes             for select using (activo);
create policy "lectura publica" on public.cafeterias        for select using (sello);
create policy "lectura publica" on public.guias_preparacion for select using (publicada);

create policy "mi perfil" on public.perfiles for all
  using (auth.uid() = id) with check (auth.uid() = id);
create policy "mis bolsas" on public.bolsas for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "mis recetas" on public.recetas for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "mis escaneos" on public.escaneos for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =====================================================================
-- AUTOMATISMO: crear el perfil al registrarse
-- =====================================================================
create function public.crear_perfil()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.perfiles (id, nombre)
  values (new.id, new.raw_user_meta_data ->> 'nombre');
  return new;
end;
$$;

create trigger al_registrarse
  after insert on auth.users
  for each row execute function public.crear_perfil();

-- =====================================================================
-- ÍNDICES (para que la app vaya rápida)
-- =====================================================================
create index on public.bolsas (user_id, fecha_apertura);
create index on public.recetas (user_id, created_at);
create index on public.cafeterias (pais, ciudad) where sello;
create index on public.cafes (tostador_id);
create index on public.escaneos (user_id, created_at);
