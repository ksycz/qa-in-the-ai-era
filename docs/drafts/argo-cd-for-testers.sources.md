# Sources for "Argo CD for testers" and its how-to

Every source was fetched on **2026-12-14** with curl from the `stable` Argo CD docs at argo-cd.readthedocs.io, converted to text, and each claim checked with a text search. The pages don't state a version number, so none is given. Quotes are short and exact (spacing normalized from the HTML). Only official docs are used: the Argo CD docs, and for Kargo the docs at docs.kargo.io, fetched the next day, **2026-12-15**, in the same way. The old `user-guide/resource_hooks/` page now says "This page has moved" and links to Sync Phases and Waves, so hooks are cited from there.

Claims that are our reading, not a quote, are marked **(our reading)**.

## Concepts, sync, tracking

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://argo-cd.readthedocs.io/en/stable/core_concepts/ | Application | "A group of Kubernetes resources as defined by a manifest." |
| same | Target state | "The desired state of an application, as represented by files in a Git repository." |
| same | Live state | "The live state of that application. What pods etc are deployed." |
| same | Sync status | "Whether or not the live state matches the target state." |
| same | Sync | "The process of making an application move to its target state. E.g. by applying changes to a Kubernetes cluster." |
| same | Sync operation status | "Whether or not a sync succeeded." |
| same | Health | "The health of the application, is it running correctly? Can it serve requests?" |
| https://argo-cd.readthedocs.io/en/stable/user-guide/tracking_strategies/ | `targetRevision` can be a branch, tag or SHA | "Argo CD relies on the targetRevision field to determine which revision of the Git repository to use. This can be a branch, tag, or commit SHA." |
| same | A branch: compared with the tip | "Argo CD will continually compare live state against the resource manifests defined at the tip of the specified branch" |
| same | A tag can be moved | "the user uses Git to change the meaning of a tag by retagging it to a different commit SHA" |
| same | A SHA pins the app; used for production | "the app is effectively pinned to the manifests defined at the specified commit. This is the most restrictive of the techniques and is typically used to control production environments." |
| same | Versions per environment, including QA | Table rows "Pin to a version (e.g. in production)", "Track patches (e.g. in pre-production)", "Track minor releases (e.g. in QA)" |
| same | Branch and tag with one name | "Argo CD may resolve it to either commit A or commit B." / "attempts to resolve it and may select a different commit than expected" / "use refs/heads/release-1.0 for branches and refs/tags/release-1.0 for tags" |
| https://argo-cd.readthedocs.io/en/stable/user-guide/best_practices/ | Manifests can change meaning without your repo changing | "the manifests for this kustomize application can suddenly change meaning, even without any changes to your own Git repository" |
| same | Separate config repository | "Using a separate Git repository to hold your Kubernetes manifests, keeping the config separate from your application source code, is highly recommended" |
| same | Separation of access | "Separation of access. The developers who are developing the application, may not necessarily be the same people who can/should push to production environments" |
| https://argo-cd.readthedocs.io/en/stable/user-guide/ci_automation/ | Changes go to Git first | "desired configuration changes are first pushed to Git, and the cluster state then syncs to the desired state in git" |
| same | Sync then wait from CI | Example: `argocd app sync guestbook` / `argocd app wait guestbook` |
| same | Sync step unnecessary with auto-sync; polling | "If automated synchronization is configured for the application, this step is unnecessary." / "polled at least every 3 minutes by default" |
| same | `argocd app wait` can end on the old commit with auto-sync **(our reading)** | Follows from the polling interval above, and from `wait` waiting for "a synced and healthy state", not for a revision. |
| same | Promotion is a change in Git **(our reading)** | Follows from "changes are first pushed to Git"; the page describes no other way to change what an application deploys. |
| https://argo-cd.readthedocs.io/en/stable/user-guide/application-specification/ | `targetRevision` under `source` | Example `source:` ... `targetRevision: HEAD # For Helm, this refers to the chart version.` |
| same | History limit | "RevisionHistoryLimit limits the number of items kept in the application's revision history, which is used for" / "informational purposes as well as for rollbacks to previous versions." (two lines of a YAML comment) / example `revisionHistoryLimit: 10` |

## Automated sync, drift, diff, rollback

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/ | A pipeline deploys by committing | "the pipeline makes a commit and push to the Git repository with the changes to the manifests" |
| same | No pruning by default | "By default (and as a safety mechanism), automated sync will not delete resources when Argo CD detects the resource is no longer defined in Git." |
| same | Self-heal off by default | "By default, changes that are made to the live cluster will not trigger automated sync." |
| same | `selfHeal: true` syncs on drift | "To enable automatic sync when the live cluster's state deviates from the state defined in Git" / `selfHeal: true` |
| same | Rollback blocked with auto-sync | "Rollback cannot be performed against an application with automated sync enabled." |
| same | Automated sync needs OutOfSync | "An automated sync will only be performed if the application is OutOfSync." |
| https://kubernetes.io/docs/concepts/workloads/controllers/job/ (fetched 2026-12-15) | Time limit for a Job | "Once a Job reaches activeDeadlineSeconds, all of its running Pods are terminated" |
| https://argo-cd.readthedocs.io/en/stable/operator-manual/rbac/ | The same rule, stated for the rollback permission (not cited on the pages, fetched 2026-12-15) | "Cannot rollback when auto-sync is enabled" |
| https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/ | With auto-sync, the way back is a Git change **(our reading)** | Follows from the rollback rule and from deploying by "a commit and push". |
| https://argo-cd.readthedocs.io/en/stable/user-guide/diffing/ | OutOfSync right after a sync | "It is possible for an application to be OutOfSync even immediately after a successful Sync operation." |
| same | A controller or webhook changes objects | "A controller or mutating webhook is altering the object after it was submitted to Kubernetes so it differs from the one in Git." |
| same | `ignoreDifferences` | "Argo CD allows you to optionally ignore differences of problematic resources." ; example `spec: ignoreDifferences:` |
| https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_app_diff/ | Exit codes | "Returns the following exit codes: 2 on general errors, 1 when a diff is found, and 0 when no diff is found" |
| same | Secrets ignored | "Kubernetes Secrets are ignored from this diff." |
| https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_app_rollback/ | Rollback by History ID | "Rollback application to a previous deployed version by History ID, omitted will Rollback to the previous version" |
| https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_app_history/ | History | "Show application deployment history" |
| https://argo-cd.readthedocs.io/en/stable/user-guide/selective_sync/ | Selective sync limits | "Your sync is not recorded in the history, and so rollback is not possible." / "Hooks are not run." |
| https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_app_get/ | `-o yaml`, tree | "Get detailed information about the application "my-app" in YAML format" / "Get application details and display them in a tree format" |
| https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_app_wait/ | What `wait` waits for | "Wait for an application to reach a synced and healthy state" |
| same | Flags | "--health Wait for health" / "--sync Wait for sync" / "--timeout uint Time out after this many seconds" |

## Health

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://argo-cd.readthedocs.io/en/stable/operator-manual/health/ | Built-in checks for standard types | "Argo CD provides built-in health assessment for several standard Kubernetes types" |
| same | Deployment check | "Observed generation is equal to desired generation." / "Number of updated replicas equals the number of desired replicas." |
| same | Running Pod healthy once ready | "A Pod with a restartPolicy of Always is considered "Healthy" once it is ready" |
| same | Run-to-completion Pod, used as hooks | "It is considered "Progressing" while it is running and only becomes "Healthy" once it has succeeded." / "such Pods are commonly used as resource hooks" |
| same | App health is the worst of immediate children | "The App health will be the worst health of its immediate child resources, based on the following priority (from most to least healthy): Healthy, Suspended, Progressing, Missing, Degraded, Unknown." |
| same | No inheritance | "the health of a resource is not inherited from child resources - it is calculated using only information about the resource itself" / "a Deployment's health is not necessarily affected by the health of its Pods" |
| same | Custom resources | "Argo CD can only determine their health reliably when custom health checks are explicitly contributed for each CRD" |
| same | `ignore-healthcheck` | "By doing this, the health status of the Deployment will not affect the health of its parent Application." |

## Hooks and waves

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/ | Hook types and when they run | "PreSync Executes prior to the application of the manifests." / "Sync Executes after all PreSync hooks completed and were successful, at the same time as the application of the manifests." / "PostSync Executes after all Sync hooks completed and were successful, a successful application, and all resources in a Healthy state." / "SyncFail Executes when the sync operation fails." / "Skip Indicates to Argo CD to skip the application of the manifest." |
| same | PreDelete and PostDelete only on deletion | "Only runs when the entire Application is being deleted" / "PostDelete Executes after all Application resources are deleted." |
| same | Usual hook kinds | "Hooks can be any type of Kubernetes resource kind, but tend to be Pod, Job, or Argo Workflows." |
| same | Failed hooks fail the sync; PreSync stops it | "If any of them fails the whole sync process will stop and will be marked as failed" / "If any of them fails the whole sync process will be marked as failed." |
| same | PreSync gate | "you can run an essential check as a PreSync hook. If it fails then the whole sync operation will stop preventing the deployment from taking place." |
| same | PostSync smoke tests | "you can run smoke tests as PostSync hooks." / "If they fail then the whole deployment will be marked as failed and Argo CD can then notify you in order to take further actions." |
| same | Nothing about undoing the deploy after a failed hook | Searched the page text for "rollback", "roll back", "revert" and "undo": no matches. |
| same | No hooks on selective sync | "Hooks do not run during a selective sync operation." |
| same | Delete policies | "HookSucceeded The hook resource is deleted when the sync succeeds." / "HookFailed The hook resource is deleted after the hook failed." / "BeforeHookCreation Any existing hook resource is deleted before the new one is created" |
| same | Default policy | "if no deletion policy is specified, Argo CD will automatically assume BeforeHookCreation rules" |
| same | `BeforeHookCreation` fits hooks with a fixed name | "It is meant to be used with /metadata/name" |
| same | No `ttlSecondsAfterFinished` | "avoid ttlSecondsAfterFinished on hook Jobs" / "the sync can end up waiting for a hook that is not there any more" |
| same | Waves | "The value is an integer that defines the ordering" / "Hooks and resources are assigned to wave 0 by default. The wave can be negative" |
| same | 2 seconds between waves | "The current delay between each sync wave is 2 seconds" |
| same | PreSync runs before the app's Secrets | "A PreSync hook is applied before everything in the Sync phase, and that includes any Secret, ConfigMap, or ServiceAccount that belongs to the same Application." |
| same | Fixes for that | "keep the credentials for your hooks outside the Application, or make the Secret a hook as well and give it a lower sync-wave" |
| same | Hooks run on every sync | "Hooks also run on every sync" / "A self-heal, a manual sync from the UI, or a change to a completely unrelated part of the Application will all run them again" |
| same | Only the hook resource decides | "Argo CD only looks at the hook resource to decide whether the phase worked. A Job that exits with 0 marks the phase as successful" |
| same | Long hooks keep the sync open | "the sync operation stays open for as long as the hook runs, and the Application's status is Progressing the whole time" / "the operation can hit its timeout while the hook is still going" |
| same | PostSync example shape | Example Job with `generateName`, `argocd.argoproj.io/hook: PostSync`, `restartPolicy: Never`, `backoffLimit: 2` |
| same | Hooks keep no report **(our reading)** | The page describes the phase result and hook deletion only; nothing stores a hook's output. |

## Notifications, ApplicationSets

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://argo-cd.readthedocs.io/en/stable/operator-manual/notifications/catalog/ | Triggers | "on-deployed Application is synced and healthy. Triggered once per commit." / "on-health-degraded Application has degraded" / "on-sync-failed Application syncing has failed" |
| https://argo-cd.readthedocs.io/en/stable/operator-manual/applicationset/Progressive-Syncs/ | Status | "Beta Feature (Since v3.3.0)" / "As an experimental feature, progressive syncs must be explicitly enabled" |
| same | Waits for Healthy | "Progressive Syncs watch for the managed Application resources to become "Healthy" before proceeding to the next stage." |

## Kargo

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.kargo.io/user-guide/core-concepts | What Kargo is | "Kargo is an unopinionated continuous promotion platform" |
| same | Freight | "Formally, freight is a "meta-artifact" that references specific revisions of artifacts like images and manifests" |
| same | Stage | "Technically, a stage is a promotion target." / "Many users equate stages with environments" |
| same | Warehouse | "a warehouse monitors one or more repositories for new revisions of artifacts" |
| https://docs.kargo.io/user-guide/how-to-guides/working-with-stages | Freight moves on only after it is verified upstream | "Freight is considered available for promotion to that Stage only after being verified in the upstream Stage(s)." |
| https://docs.kargo.io/user-guide/how-to-guides/verification | Verification is optional | "Verification is an optional, user-defined process to test the Freight in a given Stage." |
| same | What it can run | "Executing containerized integration test scripts" / "Querying monitoring tools" / "Performing HTTP requests to internal services or systems" |
| same | With no verification defined, Healthy counts | "If a Stage references one or more Argo CD Applications as part of its promotion process, but does not explicitly define any verification process, successful verification is implicitly contingent on the Applications reaching a Healthy state." |
| https://docs.kargo.io/user-guide/reference-docs/promotion-steps/argocd-update | No `desiredRevision`: no particular revision needed | "Beginning with v1.1.0, if left undefined, Kargo will not require the source to be observably synced to any particular source to be considered healthy." |
| https://docs.kargo.io/user-guide/how-to-guides/working-with-freight | Manual approval | "Manual approval bypasses verification requirements only." |
| same | It needs the permission to promote | "requires the same level of permissions as would be required to carry out that promotion" |
| https://docs.kargo.io/user-guide/how-to-guides/working-with-projects | Auto-promotion is set per Stage | "autoPromotionEnabled flag indicates whether automatic promotion is enabled for those Stages" |

## Lab files (examples, not sources)

Read at the pinned commits on 2026-12-15. Nothing was run on a cluster. The smoke test script was run on a laptop against the app's code.

| File | What the pages say about it |
|---|---|
| release-demo-gitops `ac24715`, `argocd/release-demo-{dev,staging,prod}.yaml` | All three track `targetRevision: main` and `path: chart`, with `automated`, `prune: true`, `selfHeal: true` |
| same, `chart/templates/deployment.yaml` lines 26-29 | Readiness probe on `/health`. The Argo CD docs list two conditions for a Deployment, and neither names the probe, so the page doesn't say the probe decides Healthy. |
| same, `env/staging/values.yaml` | Image tag `0.2.0` |
| same, `kargo/stages.yaml`, `kargo/project.yaml` | Staging takes Freight from dev, prod from staging; no `verification` in any Stage; no `desiredRevision`; only dev auto-promotes |
| same, `README.md` | "chart changes reach every environment at once" / "so it's a normal commit in this repo too" / the port-forward command |
| same, commits `a998f9d`, `4e4f3a7`, `62a9c4a` | The probe changed only the chart; prod promoted to 0.2.0, then to 0.1.0 |
| same, `chart/templates/smoke-test.yaml`, `chart/files/smoke-test.mjs` | The only hook: a PostSync Job that compares the version from `/health` with the image tag. 10 tries, 3 s timeout, 3 s pause: at most 57 s. Run on Node 22 and 26 against the app code of 0.1.0, 0.2.0 and 0.2.1 (pass), and a wrong version, a 500 and no answer (fail). |
| same, `README.md` | Argo CD "leaves hooks out of the sync status"; a failed smoke test also fails the Kargo promotion that started the sync. The second is the lab's statement: the Kargo docs pages cited here don't describe it. |
| same, whole repository | Searched for `verification:` (no Stage defines one) and PreSync (none) |
| Image configs of release-demo-app in GHCR | `APP_VERSION` is `v0.1.0` in 0.1.0, `v0.2.0` in 0.2.0 and `0.2.1` in 0.2.1 |
| release-demo-app `08ba25f`, `src/app.mjs`, `.github/workflows/ci.yml`, `Dockerfile` | `/health` returns a fixed `status` and `version` from `APP_VERSION`, which CI sets from the tag |
