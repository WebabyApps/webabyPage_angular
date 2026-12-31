# Webaby on OVH

Both production SSR services use the PostgreSQL 17 container `webaby-db` and database `webaby`. Docker networking is disabled. The host socket directory `/var/lib/webaby-db/socket` mounts at `/var/run/postgresql`. The persistent volume is `webaby-db-data`. The application role is `webaby_site`. Only the server stores its credentials, in the root-only `/etc/webaby-db/client.env`.

Run schema migrations as the database owner before deploying changes. Install the two scripts in this directory into `/usr/local/sbin` as root, mode 750. Deployment runs `webaby-db-check` before updating the service. It verifies both lists and rolls back a test update. For a fresh install only, `node scripts/seed-webaby.mjs` (Node 22.18+) emits the initial post and carousel SQL for the schema through 007 plus db/vps/008_exam_tutor.sql.

Backups run daily via `/etc/cron.d/webaby-db` and stay in `/var/backups/webaby-db` on this server for about two weeks. Keep an additional off-site copy for disaster recovery. Before recovery, restore the dump into a separate database and compare counts. Never import the old Neon database over the live one. Merge by post and event slug, remap event IDs for signups and preserve current homepage settings.
