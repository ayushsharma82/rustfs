// Copyright 2024 RustFS Team
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

fn main() {
    let manifest_dir = std::path::PathBuf::from(std::env::var("CARGO_MANIFEST_DIR").expect("CARGO_MANIFEST_DIR must be set"));
    let asset_dir = if cfg!(feature = "test-fixtures") {
        manifest_dir.join("../../rustfs/tests/fixtures/native-console")
    } else {
        manifest_dir.join("../../rustfs/static")
    };
    // Keep compatibility with workflows/scripts that `touch rustfs/build.rs` to force an asset refresh.
    println!("cargo:rerun-if-changed={}", manifest_dir.join("../../rustfs/build.rs").display());
    println!("cargo:rerun-if-changed={}", asset_dir.display());
}
