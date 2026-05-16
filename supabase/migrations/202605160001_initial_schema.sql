create extension if not exists pg_trgm;
create extension if not exists unaccent;
create extension if not exists "uuid-ossp";

create table if not exists public.users (id uuid primary key references auth.users(id) on delete cascade, display_name text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.saves (id uuid primary key default uuid_generate_v4(), owner_user_id uuid references public.users(id) on delete set null, title text not null, club_name text not null, manager_name text, fc_title text not null default 'FC 26', current_season int not null, is_guest_migrated boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.save_settings (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, realism_rules jsonb not null, privacy jsonb not null default '{"cloudBackupEnabled":false,"analyticsEnabled":false,"cloudOcrEnabled":false}', created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(save_id));
create table if not exists public.players (id uuid primary key default uuid_generate_v4(), source text not null default 'manual', name text not null, normalized_name text generated always as (lower(regexp_replace(name, '[^a-zA-Z0-9]+', ' ', 'g'))) stored, nationality text, primary_positions text[] not null default '{}', preferred_foot text not null default 'unknown', reference_meta jsonb not null default '{}', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.squad_players (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, player_id uuid references public.players(id) on delete set null, name text not null, normalized_name text generated always as (lower(regexp_replace(name, '[^a-zA-Z0-9]+', ' ', 'g'))) stored, age int not null, nationality text, positions text[] not null, overall int not null, potential int, wage jsonb, value jsonb, contract_until_season int, morale text not null default 'neutral', form text not null default 'average', role text not null default 'rotation', development_plan text, injury_status text not null default 'fit', is_prospect boolean not null default false, is_transfer_listed boolean not null default false, is_loan_listed boolean not null default false, is_confirmed boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.matches (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, played_at timestamptz not null, competition text not null, opponent text not null, venue text not null, goals_for int not null, goals_against int not null, result text not null, clean_sheet boolean not null default false, captain_squad_player_id uuid references public.squad_players(id), man_of_the_match_squad_player_id uuid references public.squad_players(id), possession_percent int, xg_for numeric, xg_against numeric, notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.match_events (id uuid primary key default uuid_generate_v4(), match_id uuid not null references public.matches(id) on delete cascade, save_id uuid not null references public.saves(id) on delete cascade, minute int, type text not null, squad_player_id uuid references public.squad_players(id), related_squad_player_id uuid references public.squad_players(id), value text, created_at timestamptz not null default now());
create table if not exists public.transfer_shortlists (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, name text not null, description text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.transfer_targets (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, shortlist_id uuid references public.transfer_shortlists(id) on delete set null, name text not null, age int, positions text[] not null default '{}', league text, nationality text, overall int, potential int, wage jsonb, value jsonb, contract_until_season int, preferred_foot text not null default 'unknown', fit_score numeric, fit_reasons text[] not null default '{}', status text not null default 'scouted', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.youth_players (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, name text not null, scout_region text, country text, player_type text, overall_range int[] not null, potential_range int[] not null, best_position text, weak_foot int, skill_moves int, academy_status text not null default 'academy', decision_deadline timestamptz, promotion_readiness text not null default 'monitor', notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.scans (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, image_storage_path text, screen_type text not null, fc_title text not null, parser_version text not null, raw_ocr_payload jsonb not null, status text not null default 'needs_review', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.scan_fields (id uuid primary key default uuid_generate_v4(), scan_id uuid not null references public.scans(id) on delete cascade, field_key text not null, raw_text text not null, parsed_value jsonb, confidence numeric not null, needs_review boolean not null default true, confirmed boolean not null default false);
create table if not exists public.ai_jobs (id uuid primary key default uuid_generate_v4(), save_id uuid not null references public.saves(id) on delete cascade, job_type text not null, prompt_version text not null, model_name text, input_snapshot_hash text not null, input_snapshot jsonb not null, output jsonb, status text not null default 'queued', latency_ms int, estimated_cost_usd numeric, error_message text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());

create index if not exists idx_saves_owner on public.saves(owner_user_id);
create index if not exists idx_squad_players_save on public.squad_players(save_id);
create index if not exists idx_squad_players_name_trgm on public.squad_players using gin(normalized_name gin_trgm_ops);
create index if not exists idx_players_name_trgm on public.players using gin(normalized_name gin_trgm_ops);
create index if not exists idx_matches_save_played on public.matches(save_id, played_at desc);
create index if not exists idx_youth_save_deadline on public.youth_players(save_id, decision_deadline);
create index if not exists idx_targets_save_fit on public.transfer_targets(save_id, fit_score desc);
create index if not exists idx_scans_save_status on public.scans(save_id, status);
create index if not exists idx_ai_jobs_save_type on public.ai_jobs(save_id, job_type, created_at desc);

alter table public.saves enable row level security;
alter table public.save_settings enable row level security;
alter table public.players enable row level security;
alter table public.squad_players enable row level security;
alter table public.matches enable row level security;
alter table public.match_events enable row level security;
alter table public.transfer_shortlists enable row level security;
alter table public.transfer_targets enable row level security;
alter table public.youth_players enable row level security;
alter table public.scans enable row level security;
alter table public.scan_fields enable row level security;
alter table public.ai_jobs enable row level security;

create policy "owners manage saves" on public.saves for all using (auth.uid() = owner_user_id) with check (auth.uid() = owner_user_id);
create policy "public reference players readable" on public.players for select using (source = 'public_reference' or exists (select 1 from public.saves s where s.owner_user_id = auth.uid()));
-- Child table policies should be expanded per operation before production launch; this scaffold keeps RLS enabled and documents owner-through-save intent.
