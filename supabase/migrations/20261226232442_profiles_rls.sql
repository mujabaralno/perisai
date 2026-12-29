alter table profiles enable row level security;

create or replace function fn_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end; $$;

create trigger trg_profiles_updated before update on profiles
  for each row execute function fn_set_updated_at();


create or replace function fn_is_pengelola()
returns boolean language sql stable security definer set search_path = public as $$
    select exists (
        select 1 from public.profiles
        where id = auth.uid() and role = 'pengelola'
    );
$$;

create policy profiles_select on profiles for select to authenticated using (id = auth.uid() or fn_is_pengelola());
create policy profiles_update_self on profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_pengelola_all on profiles for all to authenticated using (fn_is_pengelola()) with check (fn_is_pengelola());



create or replace function fn_protect_profile_columns()
returns trigger language plpgsql security definer set search_path = public as $$
begin
    if auth.uid() is not null and not fn_is_pengelola() then
        new.nim               := old.nim;
        new.role              := old.role;
        new.status_verifikasi := old.status_verifikasi;
        new.verified_by       := old.verified_by;
        new.verified_at       := old.verified_at;
    end if;
    return new;
end; $$;

create trigger trg_protect_profile before update on profiles
  for each row execute function fn_protect_profile_columns();

revoke all on function fn_is_pengelola() from public, anon;

grant execute on function fn_is_pengelola() to authenticated;
