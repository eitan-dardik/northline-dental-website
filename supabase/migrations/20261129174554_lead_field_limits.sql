-- W6 task 14 (#128, #35, #36): the contact form's limits, enforced in the database too.
-- The publishable key is public, so anyone can insert into leads straight through the API and skip the form:
-- only the database sees every row. One rule per constraint, so a refused insert names the rule it broke
-- (code 23514 for a check, 23503 for the location's foreign key). The form (ContactForm.jsx) has the same
-- rules, and never allows what the database refuses.
-- Never edit this file after it has run: a later change gets a new migration.

-- The form sends the office's NAME (the dropdown's value), so the foreign key points at locations.name,
-- which must then be unique. "on update cascade": renaming an office renames it in its leads too.
alter table locations
  add constraint locations_name_unique unique (name);

alter table leads
  -- name: not blank, 2 to 100 characters; letters in any language (דוד כהן, José Müller),
  -- spaces, apostrophes (O'Brien, O’Brien), period, comma, hyphen. No digits, no < > (#36).
  add constraint leads_name_not_blank  check (btrim(name) <> ''),
  add constraint leads_name_length     check (char_length(name) between 2 and 100),
  add constraint leads_name_characters check (name ~ '^[[:alpha:][:space:]''’.,-]+$'),

  -- email (optional): at most 254 characters (the standard maximum), English letters, digits and . _ % + -
  -- before the @, a domain with a dot after it (#36).
  add constraint leads_email_format check (email is null or
    (char_length(email) <= 254 and email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')),

  -- phone (optional): 7 to 20 characters, digits, spaces and + ( ) . - only: the same rule as the event kit's
  -- registrations, so the project has one phone rule (#36).
  add constraint leads_phone_format check (phone is null or phone ~ '^[0-9+().[:space:]-]{7,20}$'),

  -- message: not blank, at most 2000 characters (#35). Any language, digits and punctuation are allowed
  -- ("I'm free after 5?", "Do you take Delta Dental?"), new lines too; only < and > and control characters
  -- are refused, because the danger is text that becomes HTML (#36).
  add constraint leads_message_not_blank  check (btrim(message) <> ''),
  add constraint leads_message_length     check (char_length(message) <= 2000),
  add constraint leads_message_characters check (message !~ '[<>]'
    and regexp_replace(message, '[\r\n\t]', '', 'g') !~ '[[:cntrl:]]'),

  -- source: only what the form sends.
  add constraint leads_source_contact_page check (source = 'contact-page'),

  -- location: one of the clinic's offices (a check can't read another table; a foreign key can).
  add constraint leads_location_fk foreign key (location) references locations (name) on update cascade;

-- location, part 2: a NEW lead may only name an ACTIVE office (#36: "only one of the active clinic locations").
-- The foreign key can't look at "active", so a trigger checks it on insert. Old leads keep their office even
-- if it closes later (the trigger runs on insert only). Same code as a check (23514), with the rule's name.
create function public.leads_location_active() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- an unknown office is left to the foreign key (23503); this only refuses an office that exists but is closed
  if exists (select 1 from public.locations where name = new.location and not active) then
    raise exception 'new row for relation "leads" violates rule "leads_location_active"'
      using errcode = '23514';
  end if;
  return new;
end $$;
revoke all on function public.leads_location_active() from public, anon, authenticated;

create trigger leads_location_active
  before insert on public.leads
  for each row execute function public.leads_location_active();