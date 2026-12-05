import { getToolIcon } from "@/lib/tool-icons";

function Row({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 pr-2.5" aria-hidden={hidden || undefined}>
      {items.map((item) => {
        const tool = getToolIcon(item);
        return (
          <span
            key={item}
            className="chip"
            style={tool ? { borderColor: `${tool.color}55` } : undefined}
          >
            {tool ? (
              <tool.Icon aria-hidden style={{ color: tool.color }} className="h-3.5 w-3.5" />
            ) : (
              <span className="dot" style={{ background: "var(--mute)" }} />
            )}
            {item}
          </span>
        );
      })}
    </div>
  );
}

export function ToolMarquee({ items }: { items: string[] }) {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <Row items={items} />
        <Row items={items} hidden />
      </div>
    </div>
  );
}