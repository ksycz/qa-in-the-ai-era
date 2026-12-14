# Sources for "Argo CD for testers" and its how-to

Every source was fetched on **2026-12-14** with curl from the `stable` Argo CD docs at argo-cd.readthedocs.io, converted to text, and each claim checked with a text search. The pages don't state a version number, so none is given. Quotes are short and exact (spacing normalized from the HTML). Only official Argo CD docs are used. The old `user-guide/resource_hooks/` page now says "This page has moved" and links to Sync Phases and Waves, so hooks are cited from there.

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
| same | With auto-sync, the way back is a Git change **(our reading)** | Follows from the rollback rule and from deploying by "a commit and push". |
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
