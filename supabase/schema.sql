-- ============================================================================
-- Redação Coringa — esquema do Supabase
-- Cole este arquivo inteiro no SQL Editor do seu projeto Supabase e rode uma
-- vez (Database > SQL Editor > New query > Run). Cria a tabela "progresso",
-- uma linha por usuário, com Row Level Security garantindo que cada pessoa
-- só enxergue e altere os próprios dados.
-- ============================================================================

create table if not exists public.progresso (
  user_id uuid primary key references auth.users (id) on delete cascade,
  cartoes jsonb not null default '{}'::jsonb,
  log jsonb not null default '{}'::jsonb,
  quiz jsonb not null default '{"acertos":0,"total":0}'::jsonb,
  pratica jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Guarda os temas de redação já sorteados por cada pessoa, pra IA nunca
-- repetir um tema já visto. "add column if not exists" é seguro de rodar
-- mesmo que essa tabela já exista de uma versão anterior deste schema.
alter table public.progresso add column if not exists temas_vistos jsonb not null default '[]'::jsonb;

alter table public.progresso enable row level security;

drop policy if exists "select_own_progresso" on public.progresso;
create policy "select_own_progresso"
  on public.progresso for select
  using (auth.uid() = user_id);

drop policy if exists "insert_own_progresso" on public.progresso;
create policy "insert_own_progresso"
  on public.progresso for insert
  with check (auth.uid() = user_id);

drop policy if exists "update_own_progresso" on public.progresso;
create policy "update_own_progresso"
  on public.progresso for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Opcional, mas recomendado: garante que updated_at sempre reflita a
-- gravação mais recente, mesmo que o cliente esqueça de enviá-lo.
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_progresso_updated_at on public.progresso;
create trigger trg_progresso_updated_at
  before update on public.progresso
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Acesso por aprovação
-- Toda conta nova nasce "pendente". Só quem tiver status "aprovado" (ou for
-- admin) consegue usar o app — o proxy.js checa isso a cada request.
-- cdss7@aluno.ifal.edu.br nasce automaticamente admin + aprovado.
-- ============================================================================

create table if not exists public.perfis (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  status text not null default 'pendente' check (status in ('pendente', 'aprovado', 'negado')),
  admin boolean not null default false,
  criado_em timestamptz not null default now(),
  decidido_em timestamptz
);

-- Contas de teste criadas pelo admin podem ter prazo de validade. NULL =
-- sem prazo (acesso permanente). "add column if not exists" é seguro de
-- rodar de novo mesmo que a tabela já exista de uma versão anterior.
alter table public.perfis add column if not exists expira_em timestamptz;

alter table public.perfis enable row level security;

-- Função auxiliar com security definer: evita recursão infinita nas policies
-- de "perfis" (uma policy em perfis não pode, sem isso, consultar perfis).
create or replace function public.eh_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select coalesce((select admin from public.perfis where user_id = auth.uid()), false);
$$;

drop policy if exists "ve_proprio_perfil_ou_admin_ve_todos" on public.perfis;
create policy "ve_proprio_perfil_ou_admin_ve_todos"
  on public.perfis for select
  using (auth.uid() = user_id or public.eh_admin());

drop policy if exists "somente_admin_atualiza" on public.perfis;
create policy "somente_admin_atualiza"
  on public.perfis for update
  using (public.eh_admin());

-- Cria o perfil automaticamente sempre que uma conta é criada.
create or replace function public.criar_perfil_novo_usuario()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (user_id, email, status, admin)
  values (
    new.id,
    new.email,
    case when lower(new.email) = lower('cdss7@aluno.ifal.edu.br') then 'aprovado' else 'pendente' end,
    (lower(new.email) = lower('cdss7@aluno.ifal.edu.br'))
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil_novo_usuario();

-- Cria perfis para contas que já existiam ANTES de rodar este script pela
-- primeira vez (o gatilho acima só pega cadastros novos, daqui pra frente).
-- Todo mundo entra como "pendente" por padrão — exceto o e-mail do dev,
-- tratado à parte logo abaixo.
insert into public.perfis (user_id, email, status, admin)
select id, email, 'pendente', false
from auth.users
on conflict (user_id) do nothing;

-- Se cdss7@aluno.ifal.edu.br já tinha conta criada ANTES de rodar este
-- script, isso garante que ela vire admin/aprovada mesmo assim.
insert into public.perfis (user_id, email, status, admin)
select id, email, 'aprovado', true
from auth.users
where email ilike 'cdss7@aluno.ifal.edu.br'
on conflict (user_id) do update set status = 'aprovado', admin = true;

