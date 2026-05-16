export const LOCAL_SCHEMA_SQL = `
create table if not exists saves (id text primary key, owner_user_id text, title text not null, club_name text not null, manager_name text, fc_title text not null, current_season integer not null, is_guest integer not null default 1, created_at text not null, updated_at text not null);
create table if not exists save_settings (id text primary key, save_id text not null references saves(id), realism_rules_json text not null, privacy_json text not null, created_at text not null, updated_at text not null);
create table if not exists squad_players (id text primary key, save_id text not null references saves(id), player_id text not null, name text not null, normalized_name text not null, payload_json text not null, created_at text not null, updated_at text not null);
create index if not exists idx_squad_players_save_id on squad_players(save_id);
create index if not exists idx_squad_players_normalized_name on squad_players(normalized_name);
create table if not exists matches (id text primary key, save_id text not null references saves(id), played_at text not null, payload_json text not null, created_at text not null, updated_at text not null);
create index if not exists idx_matches_save_id_played_at on matches(save_id, played_at desc);
create table if not exists match_events (id text primary key, match_id text not null references matches(id), save_id text not null references saves(id), payload_json text not null, created_at text not null);
create table if not exists youth_players (id text primary key, save_id text not null references saves(id), name text not null, payload_json text not null, created_at text not null, updated_at text not null);
create table if not exists transfer_targets (id text primary key, save_id text not null references saves(id), name text not null, payload_json text not null, created_at text not null, updated_at text not null);
create table if not exists scans (id text primary key, save_id text not null references saves(id), screen_type text not null, parser_version text not null, raw_payload_json text not null, status text not null, created_at text not null, updated_at text not null);
create table if not exists scan_fields (id text primary key, scan_id text not null references scans(id), field_key text not null, raw_text text not null, parsed_value_json text, confidence real not null, needs_review integer not null default 1);
create table if not exists sync_queue (id text primary key, entity_type text not null, entity_id text not null, operation text not null, payload_json text not null, status text not null default 'pending', retry_count integer not null default 0, created_at text not null, updated_at text not null);
`;
