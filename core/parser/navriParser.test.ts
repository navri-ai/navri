import { parseNavri } from "./navriParser";

const sample = `
INTENT HelloWorld
  OUTPUT
    message: string

  RULES
    - set message = "Hello"
`;

console.log(JSON.stringify(parseNavri(sample), null, 2));
