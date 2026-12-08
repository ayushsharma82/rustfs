# Runtipi App Store (RustFS)

A custom [Runtipi](https://runtipi.io) App Store repository providing [RustFS](https://github.com/rustfs/rustfs) — high-performance, S3-compatible object storage built in Rust.

## Included Apps

- **`rustfs`** (`1.0.7`): Single-node RustFS server (`rustfs/rustfs:1.0.7`) with web console routing (`x-runtipi` schema v2), configurable S3 API port (`9000`), root credentials, region, healthchecks, and an automatic `rustfs-init` permission helper (`10001:10001`).

## Repository Structure

```text
.
├── __tests__/
│   └── apps.test.mjs
├── apps/
│   └── rustfs/
│       ├── config.json
│       ├── docker-compose.yml
│       └── metadata/
│           ├── description.md
│           └── logo.jpg
└── package.json
```

## Usage in Runtipi

1. Push this repository to a Git host (such as GitHub).
2. Open your Runtipi dashboard and go to **Settings > App Stores > Add App Store**.
3. Paste the repository URL and sync the app store.
4. Install **RustFS** from the App Store catalog.

## Validation

```bash
npm install
npm test
```
