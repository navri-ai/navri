export interface NavriField {
    name: string;
    type: string;
  }
  
  export interface NavriEvent {
    name: string;
    fields: NavriField[];
  }
  
  export interface NavriChannel {
    kind: "agent" | "system" | "device" | "human";
    name?: string; // humans don’t need a name
  }
  
  export interface NavriIntent {
    name: string;
    input: NavriField[];
    output: NavriField[];
    state: NavriField[];
    emits: NavriEvent[];
    consumes: string[];
    channels: NavriChannel[];
    rules: string[];
  }
  