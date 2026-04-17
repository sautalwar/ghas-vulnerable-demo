# CustomerHub API — Intentionally Vulnerable Demo

> **WARNING: This repository is INTENTIONALLY VULNERABLE.** It contains fake secrets, outdated dependencies with known CVEs, and insecure code patterns. It exists solely to demonstrate GitHub Advanced Security (GHAS) scanning capabilities.

## Purpose
This repo is a test target for the [GHAS Security Scanner](https://github.com/sautalwar/ghcopilot-pii-demo) dashboard. It demonstrates detection of:
- Hardcoded secrets and credentials
- Vulnerable dependencies with known CVEs
- Code vulnerabilities (SQL injection, XSS, command injection)
- Security misconfigurations

## All Credentials Are FAKE
Every secret, key, and password in this repo is a fabricated example value. No real credentials are exposed.

## Stack
- Node.js / Express
- MongoDB
- Redis
- Docker Compose
