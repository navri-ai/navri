import { NavriIntent, NavriField, NavriEvent, NavriChannel } from "../nir/types";

export function parseNavri(source: string): NavriIntent[] {
  const lines = source.split("\n").map(l => l.trimEnd());

  const intents: NavriIntent[] = [];
  let current: NavriIntent | null = null;
  let mode: string | null = null;

  const pushField = (target: NavriField[], line: string) => {
    const [name, type] = line.split(":").map(s => s.trim());
    if (!name || !type) return;
    target.push({ name, type });
  };

  for (let raw of lines) {
    const line = raw.trim();

    if (line.startsWith("INTENT ")) {
      // Finaliza o intent anterior
      if (current) intents.push(current);

      const name = line.replace("INTENT ", "").trim();
      current = {
        name,
        input: [],
        output: [],
        state: [],
        emits: [],
        consumes: [],
        channels: [],
        rules: []
      };

      mode = null;
      continue;
    }

    if (!current) continue;

    // Detecta seções
    if (["INPUT", "OUTPUT", "STATE", "EMITS", "CONSUMES", "CHANNELS", "RULES"].includes(line)) {
      mode = line;
      continue;
    }

    if (!mode || !line) continue;

    // Processamento por seção
    switch (mode) {
      case "INPUT":
        pushField(current.input, line);
        break;

      case "OUTPUT":
        pushField(current.output, line);
        break;

      case "STATE":
        pushField(current.state, line);
        break;

      case "EMITS":
        // Evento no formato EventName(field, field)
        const eventMatch = line.match(/(\w+)\((.*)\)/);
        if (eventMatch) {
          const name = eventMatch[1];
          const fieldsRaw = eventMatch[2].split(",").map(f => f.trim());
          const fields: NavriField[] = fieldsRaw.map(f => {
            const [fn, ft] = f.split(/[\s:]+/); // aceita "orderId uuid" ou "orderId: uuid"
            return { name: fn, type: ft };
          });
          current.emits.push({ name, fields });
        }
        break;

      case "CONSUMES":
        current.consumes.push(line);
        break;

      case "CHANNELS":
        if (line === "human") {
          current.channels.push({ kind: "human" });
        } else {
          // Formato: - agent: BillingAgent
          const m = line.match(/-\s*(\w+):\s*(\w+)/);
          if (m) current.channels.push({ kind: m[1] as any, name: m[2] });
        }
        break;

      case "RULES":
        if (line.startsWith("- ")) {
          current.rules.push(line.replace("- ", "").trim());
        }
        break;
    }
  }

  // Finaliza o último intent
  if (current) intents.push(current);

  return intents;
}
