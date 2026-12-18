create table if not exists leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null,
  company text,
  role text,
  spend_band text,
  report_id text not null,
  kind text not null default 'report',
  monthly_savings integer not null default 0
);

-- Only the server (service role key) writes here. Block all public access.
alter table leads enable row level security;

-- Allow the server-side key to read and write leads
grant select, insert on public.leads to service_role;
