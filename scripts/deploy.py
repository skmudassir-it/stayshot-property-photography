#!/usr/bin/env python3
"""Dokploy REST lifecycle for the StayShot app."""
import json
import os
import sys
import urllib.error
import urllib.request

BASE = "http://127.0.0.1:3000/api"
KEY = os.environ.get("DOKPLOY_API_KEY", "")
if not KEY:
    print("FATAL: DOKPLOY_API_KEY not set")
    sys.exit(1)

HDRS = {"X-API-Key": KEY, "Content-Type": "application/json"}


def rpc(name, payload):
    req = urllib.request.Request(
        BASE + "/" + name,
        data=json.dumps(payload).encode(),
        headers=HDRS,
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read()
            if not raw:
                return {}
            try:
                return json.loads(raw.decode())
            except Exception:
                return {}
    except urllib.error.HTTPError as e:
        return {"_http_error": e.code, "_body": e.read().decode(errors="ignore")[:300]}
    except Exception as e:
        return {"_error": repr(e)}


def main():
    APP = "stayshot-property-photography"
    GIT = "https://github.com/skmudassir-it/stayshot-property-photography.git"
    DOMAIN = "stayshot-property-photography.amsitservices.com"

    project_id = None
    env_id = None

    r = rpc("project.create", {"name": APP, "description": "StayShot Property Photography"})
    if isinstance(r.get("project"), dict) and r["project"].get("projectId"):
        project_id = r["project"]["projectId"]
        env = r.get("environment")
        env_id = env.get("environmentId") if isinstance(env, dict) else None
        print("project.created", project_id, env_id, flush=True)
    else:
        print("project.create ->", str(r)[:200], flush=True)
        r2 = rpc("project.all", {})
        for p in r2.get("projects") or []:
            if p.get("name") == APP or p.get("appName") == APP:
                project_id = p.get("projectId")
                break
        if project_id:
            r3 = rpc("environment.all", {"projectId": project_id})
            envs = r3.get("environments") or []
            if envs:
                env_id = envs[0].get("environmentId")
            print("project.found", project_id, env_id, flush=True)

    if not project_id or not env_id:
        print("FATAL: no project/environment", project_id, env_id)
        sys.exit(1)

    r = rpc(
        "application.create",
        {
            "name": "StayShot Property Photography",
            "appName": APP,
            "environmentId": env_id,
        },
    )
    app_id = r.get("applicationId")
    print("application.create ->", str(r)[:200], flush=True)
    if not app_id:
        print("FATAL: no applicationId")
        sys.exit(1)

    r = rpc(
        "application.saveBuildType",
        {
            "applicationId": app_id,
            "buildType": "nixpacks",
            "dockerfile": None,
            "dockerContextPath": None,
            "dockerBuildStage": None,
            "herokuVersion": None,
            "railpackVersion": None,
        },
    )
    print("buildType ->", str(r)[:120], flush=True)

    r = rpc(
        "application.saveGitProvider",
        {
            "applicationId": app_id,
            "customGitUrl": GIT,
            "customGitBranch": "main",
            "customGitBuildPath": "/",
            "watchPaths": None,
            "enableSubmodules": False,
            "customGitSSHKeyId": None,
        },
    )
    print("gitProvider ->", str(r)[:120], flush=True)

    r = rpc(
        "application.saveEnvironment",
        {
            "applicationId": app_id,
            "env": "",
            "buildArgs": None,
            "buildSecrets": None,
            "createEnvFile": True,
        },
    )
    print("environment ->", str(r)[:120], flush=True)

    r = rpc(
        "domain.create",
        {
            "host": DOMAIN,
            "https": True,
            "certificateType": "letsencrypt",
            "applicationId": app_id,
            "port": 3000,
            "domainType": "application",
            "stripPath": False,
        },
    )
    print("domain ->", str(r)[:120], flush=True)

    r = rpc("application.deploy", {"applicationId": app_id})
    print("deploy ->", str(r)[:200], flush=True)
    print("APP_ID=" + app_id, flush=True)

    with open("/tmp/stayshot_ids.json", "w") as f:
        json.dump(
            {"applicationId": app_id, "projectId": project_id, "environmentId": env_id},
            f,
        )


if __name__ == "__main__":
    main()
