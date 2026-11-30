# Bitwarden Helm chart RPO/RTO with MSSQL Always On

The official Bitwarden Helm chart targets Kubernetes deployments and is the only path to meaningful HA for self-hosted Bitwarden. Out of the box it spins up an in-cluster MSSQL Express container, which is a single point of failure. To meet enterprise RTO/RPO targets, you need to swap that for external SQL Server Always On Availability Groups.

## Realistic RTO/RPO targets per topology

| Topology | RTO | RPO | Annual cost (Azure Canada) |
|----------|-----|-----|---------------------------|
| Docker single-node default | 4-24 hours | 24 hours (nightly backup) | ~$300 CAD VM only |
| Helm single-node MSSQL | 1-4 hours | 24 hours | ~$750 CAD AKS + storage |
| Helm + external Always On AG | **< 15 min** auto failover | **0 (sync commit)** | ~$2,400 CAD AKS + SQL MI |
| Helm + Always On + ASR cross-region | < 1 hour | < 5 min | ~$3,600 CAD full DR |

## Critical files to back up

- `my-values.yaml` (Helm values)
- Kubernetes Secrets (SMTP, SQL creds, install ID, encryption keys)
- `./core/attachments` (vault item attachments)
- `./core/aspnet-dataprotection` (auth token signing keys)
- Install ID and Install Key from bitwarden.com/host

## What breaks if you skip this

Without external Always On: at the moment the MSSQL pod dies, vault is offline. Recovery requires manual restore from backup, with RPO equal to backup frequency. For a 5-user shop that can tolerate 4 hours of vault outage per quarter, default Helm is fine. For 30 users where vault outage blocks billable work, Always On pays for itself the first incident.
