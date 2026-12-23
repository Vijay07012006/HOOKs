# In useContext hook
# processes
creat Context -> provide Context -> consume context

## Local security check

Never commit API credentials or put private keys in browser code. Keep local settings in ignored `.env` files; use placeholder values in versioned examples. Before committing, install [Gitleaks](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) from its checksum-verified release and run `gitleaks git --staged --redact=100 --no-banner`. The GitHub workflow separately checks the tracked snapshot and introduced commits. Rotate exposed credentials at their provider even after deleting them from source.
