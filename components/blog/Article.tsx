import { withCitations } from "@/components/blog/cite";
import { blockIds } from "@/lib/blog/helpers";
import type { Block } from "@/lib/blog/types";

const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cites = (block: Block) => blockIds(block).join(",") || undefined;

export function Article({ body }: { body: Block[] }) {
  return (
    <div id="article" className="prose">
      {body.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} id={anchor(block.text)}>
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} data-cites={cites(block)}>
                {withCitations(block.text)}
              </p>
            );
          case "note":
            return (
              <p key={i} data-cites={cites(block)} className="note">
                {withCitations(block.text)}
              </p>
            );
          case "ul":
          case "ol": {
            const List = block.type;
            return (
              <List key={i}>
                {block.items.map((item) => (
                  <li key={item} data-cites={cites({ type: "p", text: item })}>
                    {withCitations(item)}
                  </li>
                ))}
              </List>
            );
          }
        }
      })}
    </div>
  );
}
