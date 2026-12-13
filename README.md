# Daylist

## Setup

`.env`:

```env
AUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3410/api/auth/
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
SUPABASE_URL=https://<projeto>.supabase.co
SUPABASE_SECRET_KEY=sb_secret_...
DATABASE_URL=postgresql://...   # só para backup/restore
MCP_API_KEY=...                 # token do agente de IA no /api/mcp
MCP_USER_ID=...                 # id (Google sub) do usuário que o agente usa
```

`DATABASE_URL`: no Supabase, **Connect → Direct → Session pooler** (funciona em IPv4). A senha é a do banco, definida na criação do projeto (dá para resetar em Project Settings → Database).

Projeto novo: rode [supabase/migrations/20261112000000_initial.sql](supabase/migrations/20261112000000_initial.sql) no SQL Editor.

```sh
nvm use 24
yarn dev
```

## MCP

`POST /api/mcp` é um servidor MCP (Streamable HTTP, sem sessão) para um agente de IA criar tickets e goals. Autentica com `Authorization: Bearer $MCP_API_KEY` ou `?key=$MCP_API_KEY` na URL (para os connectors do claude.ai, que não mandam header) e age como o usuário `MCP_USER_ID`.

Tools:

- `create_ticket`: `description`, `date` (`YYYY-MM-DD`), `time` (`HH:mm`), `tag`, `type` (`task`/`event`), `durationMinutes`. Com `date` vai para o dia; sem `date` vai para o goal da semana atual (`Week - Dec 14-18`, seg–sex; no fim de semana, a próxima), criado se não existir. Tag desconhecida ou ausente vira `OTHER`.
- `create_goal`: `description`.
- `list_tags`.

Tickets criados pelo MCP não vão para o Google Calendar: a sincronização usa o token da sessão do navegador.

```sh
claude mcp add --transport http daylist http://localhost:3410/api/mcp --header "Authorization: Bearer $MCP_API_KEY"
```

## Backup e restore

Precisa do Docker rodando. Os comandos funcionam no PowerShell e no bash, a partir da raiz do projeto.

### Backup

Gera `backups/backup-AAAA-MM-DD-HHMM.sql` com os dados de `tags` e `tickets`:

```sh
docker run --rm --env-file .env -v "${PWD}/backups:/backups" postgres:17-alpine sh -c 'pg_dump "$DATABASE_URL" --data-only -t public.tags -t public.tickets -f /backups/backup-$(date +%F-%H%M).sql'
```

### Restore

**Apaga os dados atuais** das duas tabelas e carrega o backup, tudo numa transação: se der erro, nada muda. Troque o nome do arquivo:

```sh
docker run --rm --env-file .env -e FILE=backup-2026-11-12-1530.sql -v "${PWD}/backups:/backups" postgres:17-alpine sh -c 'psql "$DATABASE_URL" -v ON_ERROR_STOP=1 --single-transaction -c "truncate tags, tickets" -f "/backups/$FILE"'
```

Em um projeto Supabase novo, rode a migration antes do restore.

`backups/` está no `.gitignore`.
