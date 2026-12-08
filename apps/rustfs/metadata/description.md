# RustFS

**RustFS** is a high-performance, distributed, S3-compatible object storage system built in Rust and released under the permissive Apache 2.0 license.

## Features

- **S3 Compatibility**: Works with standard S3 SDKs, CLI tools (`aws`, `rc`), Terraform, and backup tools.
- **Web Console**: Built-in management console for managing buckets, objects, IAM users/policies, versioning, lifecycle rules, and Object Lock.
- **Memory Safety & Performance**: Written in Rust without garbage-collection pauses.
- **Persistent Storage**: Stores object data in `${APP_DATA_DIR}/data` and server logs in `${APP_DATA_DIR}/logs` with automatic permission initialization for the non-root `rustfs` container user (`10001:10001`).

## Ports & Endpoints

| Service | Container Port | Default Host Access |
| --- | --- | --- |
| Web Console | `9001` | Runtipi app port / exposed domain |
| S3 API | `9000` | `http://<host-ip>:9000` (configurable via **S3 API Port**) |

## Configuration

- **Root Access Key** (`RUSTFS_ACCESS_KEY`): Minimum 3 characters (default: `rustfsadmin`).
- **Root Secret Key** (`RUSTFS_SECRET_KEY`): Minimum 8 characters (required at install time).
- **S3 API Port** (`RUSTFS_S3_PORT`): Host port mapped to the S3 API endpoint (default: `9000`).
- **Default Region** (`RUSTFS_REGION`): Default S3 region identifier (default: `us-east-1`).

When connecting S3 clients directly to `http://<host-ip>:9000`, configure path-style addressing (`force_path_style = true` / `s3_use_path_style = true`).

## Links

- Website: https://rustfs.com
- Documentation: https://docs.rustfs.com
- Source Code: https://github.com/rustfs/rustfs
