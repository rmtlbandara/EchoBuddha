# Dependency advisory resolution

The release updated Astro from 7.4.2 to 7.4.12 and refreshed compatible transitive packages. That resolved directly patchable Astro advisories. On 2026-11-18, npm still reported the high-severity Picomatch single-branch repeated-extglob ReDoS advisory, `GHSA-fc5q-39xc-vjpf`, through ten transitive package paths.

At release time, the npm registry's latest Picomatch release remained 4.0.7, and the advisory identified versions through 4.0.7 while listing no patched version. `npm audit fix --force` proposed an unrelated breaking Astro downgrade and was rejected.

GitHub subsequently marked `GHSA-fc5q-39xc-vjpf` withdrawn on 2026-11-18 because it is not a security issue. On 2026-11-27, `npm audit --json` reported zero critical, high, moderate, low, or total vulnerabilities for the locked dependency graph.

The active exception is therefore removed rather than extended. `governance/dependency-risk-exceptions.json` retains only an inactive historical record of the withdrawn advisory, and `scripts/audit-dependencies.mjs` again blocks every high or critical npm finding without an exception path.
