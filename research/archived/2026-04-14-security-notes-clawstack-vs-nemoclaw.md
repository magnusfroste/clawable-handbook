# Security research notes (2026-04-14)

Purpose: working notes for future revisions of handbook chapters on security and implementation.
Status: internal draft, not part of Astro content pipeline.

## Context discussed

- Comparing baseline security in ClawStack deployments (Dockerized OpenClaw instances) versus NemoClaw-style hardened runtime controls.
- Evaluating whether NemoClaw should be used as an additional defense layer.
- Clarifying what "hardened VPS" means in practice for ClawStack + OpenClaw + Paperclip.

## Main conclusions

- ClawStack provides strong operational convenience and decent infrastructure baseline (provisioning, TLS, container separation), but it is not a complete agent-security stack by itself.
- For internet-exposed or business-critical workloads, adding NemoClaw-like controls is generally worth it.
- Containerization alone is not sufficient for agentic systems; the higher-risk layer is often outbound/tool behavior, not only inbound exposure.

## Risk framing

- Even with no known SSRF bug today, SSRF risk remains a class risk in agent workflows (future skills/plugins/handler changes can reintroduce it).
- In enterprise environments behind firewalls, significant risks still remain because many agent attacks occur inside allowed zones and approved channels.
- "Blocked inbound + allowlisted enterprise traffic" reduces perimeter risk, but does not solve:
  - prompt injection to tool misuse
  - data exfiltration via legitimate outbound channels
  - secret leakage in outputs/logs/memory
  - lateral abuse through A2A/webhook paths

## Practical hardening baseline for ClawStack

Recommended firewall exposure on Hetzner/fronting firewall:

- Allow inbound: 443/tcp from anywhere
- Allow inbound: 80/tcp from anywhere (ACME/redirect)
- Allow inbound: 22/tcp only from fixed admin IP ranges (or VPN-only)
- Deny all other inbound

Do not expose agent internal ports publicly:

- 18789 (OpenClaw UI/API)
- 18800 (A2A gateway)
- Paperclip internal service ports

Run internal services on private Docker network and publish only through reverse proxy on 443.

## Minimum security controls still needed

1. Egress control: default-deny outbound where feasible; strict allowlists.
2. SSRF guardrails: URL + DNS + resolved IP checks, redirect-safe validation.
3. Secret hygiene: env/vault only, output and log redaction.
4. Approval gates: irreversible or high-risk actions require human checkpoint.
5. Auditability: structured logs for all tool calls and outbound attempts.
6. Runtime hardening: non-root containers, least privilege, read-only fs where possible.

## Product opportunity inside ClawStack

Potential module: ClawStack Guard (security add-on)

MVP scope:

- Policy proxy/sidecar enforcing outbound policy
- SSRF protections at request layer
- Policy schema (allowed domains, blocked CIDRs, allowed ports)
- Basic approval rules for risky actions
- Append-only audit trail and simple dashboard

Estimated delivery shape:

- MVP: 4-8 weeks with 2 senior engineers
- v1: 2-3 months (alerts, templates, better tenancy isolation)
- Enterprise: 4-6 months (SIEM/compliance depth)

## Handbook revision hooks

Potential updates in chapter 26 (security):

- Add clearer distinction between perimeter security and agent runtime security.
- Add a short "Containerized OpenClaw is not enough" subsection.
- Add a practical firewall + segmentation baseline for self-hosted deployments.
- Add explicit guidance on outbound-control-first hardening.

Potential updates in implementation/self-hosting sections:

- Include a recommended network topology (proxy-only public edge).
- Include security tiers: baseline -> hardened -> enterprise.
- Include a "first week hardening checklist" for new operators.

## Open research snapshot (2026-04-14)

Question: how common are containerized OpenClaw deployments versus host-level installs with broad filesystem access?

Evidence quality note:

- There is no public, authoritative deployment telemetry split (container vs host) from OpenClaw maintainers that we could verify.
- Most available signals are indirect: GitHub issues, docs/guides, and community posts.
- Therefore, this section is directional, not statistically definitive.

Signals collected:

- GitHub issue search (`openclaw/openclaw`) returned high volumes for Docker/sandbox topics:
  - ~739 issues matching "docker"
  - ~460 issues matching "sandbox"
  - ~310 issues matching "mac mini" / "macmini"
- Community and blog content repeatedly position Docker as preferred for VPS/production-like operation, while native install is still framed as easiest for first local setup.
- Multiple community references indicate many home users run OpenClaw on dedicated Mac minis/laptops with loopback binding and dedicated non-admin user accounts.

Interpretation for handbook drafting:

- The ecosystem appears mixed, not binary:
  - significant Docker/container usage (especially VPS, multi-service, always-on setups)
  - significant host-local usage on personal hardware (especially Mac mini and laptops)
- Broad host filesystem access remains common in local-first setups because that is part of OpenClaw's utility model.
- Container mode often trades off some "full host agency" for better blast-radius control.

Practical framing to include in future chapter revisions:

- "Container reduces risk but can reduce convenience/capability unless mounts and tool policies are intentionally configured."
- "Host install maximizes capability but needs stronger operational discipline (least privilege user, loopback-only gateway, strict skills policy, approvals, and logs)."
- "Choose deployment model by task profile:"
  - coding/research/API tasks -> container-first default
  - deep personal automation over host files/apps -> host install with stricter controls

## Suggested chapter insertion idea

Add a short matrix in security/implementation chapters:

- Host-native OpenClaw:
  - capability: high
  - isolation: low by default
  - recommended for: advanced users needing deep host integration
- Containerized OpenClaw:
  - capability: medium/high (depends on mounts and policy)
  - isolation: medium/high
  - recommended for: most self-hosted users and production-like operation
- Hardened/sandboxed runtime layer (e.g. NemoClaw-like controls):
  - capability: medium/high
  - isolation: high
  - recommended for: internet-facing and business-critical deployments

## Zero-trust addendum (Cloudflare + ClawStack)

Timestamp: 2026-04-14T13:50:49+02:00

Key clarification:

- Cloudflare Zero Trust (Access + Tunnel) significantly improves perimeter posture, but does not by itself solve agent-runtime risks.
- Value gained is mostly in ingress protection: hidden origin IP, reduced port-scan surface, stronger identity gate for human/admin access.
- Main residual risk remains post-auth and in-policy behavior by the agent itself.

What Cloudflare layer helps with:

- Reduced direct exposure of VPS/origin services.
- Better control over who can reach control/admin surfaces (SSO, MFA, device posture).
- Additional edge controls (WAF/rate-limit/access policy) before traffic reaches ClawStack.

What Cloudflare layer does not solve:

- Prompt injection leading to allowed but harmful tool calls.
- Skill/plugin injection and supply-chain risk.
- Data exfiltration over legitimate outbound paths.
- Over-privileged MCP connectors and broad skill permissions.

Working principle to add in security chapter:

- "Perimeter zero-trust answers: who can come in."
- "Agent runtime zero-trust answers: what can happen after access is granted."

## Enterprise orchestrator note (100+ employee context)

Core point:

- Single-user compromise is usually bounded; orchestrator compromise in enterprise can create systemic blast radius across multiple connected systems.

Suggested control-plane approach for OpenClaw orchestrators using MCP across 3-6 platforms:

1. Central policy engine for all skill/tool execution.
2. Per-agent and per-connector identity with short-lived credentials.
3. Risk-tiered action classes (read-only, low-risk write, high-risk mutation).
4. Mandatory approval gates for irreversible/high-impact actions.
5. Per-team isolation boundaries (secrets, policies, workspaces, connectors).
6. Immutable audit trail + fast kill-switch for connectors/skills/agents.

Short message for chapter language:

- "In agentic systems, the agent is an internal actor with privileged potential; security must assume insider-like failure modes by default."

## Repository note

- `research/` directory is outside `src/` and therefore not included in normal Astro content rendering by default.
- Keep this folder for draft analysis, incident notes, and chapter revision prep material.
