# How to Run

1. **Start the database**

   ```bash
   docker run -it --rm \
     -e POSTGRES_PASSWORD=wow \
     -e POSTGRES_USER=wow \
     -e POSTGRES_DB=wow \
     -p 5432:5432 \
     postgres \
     -c log_statement=all \
     -c wal_level=logical
   ```

2. **Install dependencies**

   ```bash
   pnpm i
   ```

3. **Configure environment**

   Copy `.env.example` to `.env` in `packages/zero`

4. **Start zero-cache** (in `packages/zero`)

   ```bash
   pnpm zero-cache-dev
   ```

5. **Start the server** (in `apps/server`)

   ```bash
   pnpm dev
   ```

6. **Start the web app** (in `apps/web`)

   ```bash
   pnpm dev
   ```
