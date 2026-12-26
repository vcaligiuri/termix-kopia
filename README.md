# Kopia for Termix

Browse Kopia repositories from Termix through the Kopia server API: snapshots, files, policies and, with permission, manual snapshots and mounts.

## Setup

You need a running Kopia server that Termix can reach. In the plugin settings, fill in up to three repositories:

| Setting                        | Meaning                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Name                           | Label on the repository button                                                                              |
| Connection source              | Manual fields, or a config file                                                                             |
| Server URL, username, password | Your Kopia server login. Passwords are stored as secrets                                                    |
| Config file                    | JSON array of `{id, label, url, user, pass}`, where `id` is the slot number, kept in the plugin data folder |
| Read-only                      | Refuses snapshots and mounts                                                                                |

**Host names** optionally renames Kopia hosts: `kopiahost=Folder/Name`, separated by commas.

Private and LAN addresses are allowed only for server URLs that an admin configured.

## Permissions

- **use**: browse repositories, snapshots and policies (admins and users)
- **download**: preview and download files (admins)
- **manage**: take snapshots and mount or unmount (admins)

## Limits

- Previews and downloads are limited to 64 MB.
- Mounts appear on the machine running the Kopia server.
- A server can only snapshot its own sources.

## License

Apache-2.0
