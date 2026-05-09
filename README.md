# env-check

Validate `.env` files against `.env.example` and detect potential hardcoded secrets.

## Install
```bash
npm install -g env-check-cli
```

## Usage
```bash
env-check                    # Check .env vs .env.example
env-check .env.local         # Check specific file
env-check .env .env.template # Custom example file
```

## What It Checks
- Missing variables (in example but not in .env)
- Empty variables that have defaults in example
- Extra variables (in .env but not in example)
- Hardcoded secrets (PASSWORD, TOKEN, API_KEY, etc.)

## License
MIT
