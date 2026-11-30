# LinkedIn post: Power Platform Pipelines: platform host or custom host? (Mon 14 Dec, 18:00 PKT)

Image: `2026-12-14-pipelines-host.png`
No first comment needed: the link is in the post.

---

Power Platform Pipelines can move your solutions dev → test → prod without building an Azure DevOps or GitHub pipeline.

The first real decision is the host.

🏠 Platform host
Set up automatically. Fine for personal apps and experiments. But personal pipelines can't be shared or extended, and stop at two targets.

🏢 Custom host
Owned by a platform team. Shared pipelines, more stages, approval gates before production, and one view of every deployment.

Our rule of thumb: if a customer or a business process depends on it, use a custom host.

The full guide, including a setup checklist and when you still want Azure DevOps or GitHub:
👉 https://kaizenai.systems/blog/power-platform-pipelines-platform-vs-custom-host/

#PowerPlatform #ALM #DevOps #Dataverse #ManagedEnvironments
