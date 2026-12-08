import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { appInfoSchema, dynamicComposeSchemaYaml } from "@runtipi/common/schemas";
import { type } from "arktype";
import jsyaml from "js-yaml";

const appsRoot = path.join(process.cwd(), "apps");

const getAppDirs = () => {
  return fs
    .readdirSync(appsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
};

describe("Runtipi App Store validation", () => {
  const apps = getAppDirs();

  it("contains at least one app", () => {
    assert.ok(apps.length > 0, "Expected at least one app under apps/");
  });

  it("has unique app IDs and primary ports", () => {
    const configs = apps.map((app) =>
      JSON.parse(fs.readFileSync(path.join(appsRoot, app, "config.json"), "utf8")),
    );
    const ids = configs.map((cfg) => cfg.id);
    const ports = configs.map((cfg) => cfg.port).filter(Boolean);

    assert.equal(new Set(ids).size, ids.length, "Duplicate app id found");
    assert.equal(new Set(ports).size, ports.length, "Duplicate app port found");
  });

  for (const app of apps) {
    describe(`app: ${app}`, () => {
      const appDir = path.join(appsRoot, app);
      const requiredFiles = [
        "config.json",
        "docker-compose.yml",
        "metadata/description.md",
        "metadata/logo.jpg",
      ];

      for (const relPath of requiredFiles) {
        it(`has ${relPath}`, () => {
          assert.equal(fs.existsSync(path.join(appDir, relPath)), true);
        });
      }

      it("has a valid JPEG logo", () => {
        const logoBytes = fs.readFileSync(path.join(appDir, "metadata/logo.jpg"));
        assert.ok(logoBytes.length > 0, "logo.jpg must not be empty");
        assert.equal(logoBytes[0], 0xff);
        assert.equal(logoBytes[1], 0xd8);
      });

      it("has a valid config.json matching appInfoSchema", () => {
        const raw = fs.readFileSync(path.join(appDir, "config.json"), "utf8");
        const parsedJson = JSON.parse(raw);
        assert.equal(parsedJson.id, app, "config.json id must match directory name");
        assert.equal(parsedJson.dynamic_config, true, "dynamic_config should be true");

        const result = appInfoSchema.omit("urn")(parsedJson);
        assert.equal(
          result instanceof type.errors,
          false,
          result instanceof type.errors ? result.summary : undefined,
        );

        assert.ok(parsedJson.created_at > 0 && parsedJson.created_at < Date.now());
        assert.ok(parsedJson.updated_at > 0 && parsedJson.updated_at < Date.now());
      });

      it("has a valid docker-compose.yml matching Runtipi schema v2", () => {
        const config = JSON.parse(fs.readFileSync(path.join(appDir, "config.json"), "utf8"));
        const composeRaw = fs.readFileSync(path.join(appDir, "docker-compose.yml"), "utf8");
        const compose = jsyaml.load(composeRaw);

        assert.equal(compose?.["x-runtipi"]?.schema_version, 2);

        const normalizedForCommon = {
          ...compose,
          "x-runtipi": {
            overrides: compose?.["x-runtipi"]?.overrides ?? [],
          },
        };
        const result = dynamicComposeSchemaYaml(normalizedForCommon);
        assert.equal(
          result instanceof type.errors,
          false,
          result instanceof type.errors ? result.summary : undefined,
        );

        assert.ok(compose?.services?.[app], `Expected main service '${app}' in docker-compose.yml`);
        assert.equal(compose.services[app]["x-runtipi"]?.is_main, true);

        const imageTag = compose.services[app].image.split(":")[1];
        assert.ok(imageTag?.includes(config.version), "Image tag must match config.json version");
      });
    });
  }
});
