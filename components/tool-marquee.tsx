import { getToolIcon } from "@/lib/tool-icons";

const TOOLS = [
  "Kubernetes",
  "AWS",
  "GCP",
  "Terraform",
  "Docker",
  "Helm",
  "Argo CD",
  "Jenkins",
  "GitHub Actions",
  "Prometheus",
  "Grafana",
  "Dynatrace",
  "Vault",
  "SonarQube",
  "Trivy",
  "Cloudflare",
  "Tailscale",
  "GitOps",
];

export function ToolMarquee() {
  const row = (hidden: boolean) =>
    TOOLS.map((label) => {
      const tool = getToolIcon(label);
      return (
        <li
          key={`${label}-${hidden}`}
          aria-hidden={hidden || undefined}
          className="mr-3 flex items-center gap-2.5 rounded-2xl border border-rule bg-card px-4 py-2.5"
        >
          {tool && <tool.Icon aria-hidden className="h-5 w-5" style={{ color: tool.color }} />}
          <span className="whitespace-nowrap text-[0.95rem] font-medium text-ink">{label}</span>
        </li>
      );
    });

  return (
    <div className="marquee" aria-label="Tools I work with">
      <ul className="marquee-track py-1">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
