# NavriScript v0.1  

### The Intent-Native Language for Autonomous Agents

---

## 1. Purpose

NavriScript is a domain-specific language designed for a world where  

**software is created, executed and maintained primarily by artificial intelligence**.

It exists for two reasons:

1. To allow **humans** to describe *meaning and intent*, not code.  

2. To allow **AIs** (LLMs, copilots, autonomous agents, runtimes) to transform those intents  

   into executable, observable, optimized systems.

Traditional distinctions like "frontend" and "backend" no longer apply.  

NavriScript defines **capabilities, data, events and agent interfaces** in a unified semantic layer.

---

## 2. Philosophy

NavriScript is:

- **Intent-based**: humans express what should happen.  

- **Graph-native**: each intent becomes a node in a semantic graph.  

- **Agent-oriented**: designed for agent-to-agent interaction.  

- **Headless by default**: no UI concepts. Any interface (voice, app, IoT) consumes Navri.  

- **Deterministic**: predictable structure for parsing and compiling.  

- **Readable for humans, structured for AI**.

---

## 3. NavriScript Core Blocks

Each `.navri` file contains one or more **INTENT** blocks.

An intent describes:

1. **INPUT** → what data is required  

2. **OUTPUT** → what data is produced  

3. **STATE (optional)** → domain state associated with this capability  

4. **EMITS** → events published  

5. **CONSUMES** → events or signals this intent reacts to  

6. **CHANNELS** → which agents/systems may trigger this intent  

7. **RULES** → semantic instructions for AI to implement

---

## 4. Syntax Overview

A NavriScript file uses **section headers** written in uppercase.

Indentation: **2 spaces**  

Comments: `#`

Minimal structure:

INTENT <Name>

INPUT

field: type

OUTPUT

field: type

RULES

- <semantic instruction>

Example:

INTENT HelloWorld

OUTPUT

message: string

RULES

- set message = "Hello from Navri"

---

## 5. Data Types

Built-ins (v0.1):

- `string`

- `int`

- `float`

- `boolean`

- `uuid`

- `datetime`

- `money`

- `json`

- `list<T>`

- `map<K, V>`

LLM agents may extend types in future versions.

---

## 6. INTENT Block

### Structure:

INTENT <Name>

INPUT

<field>: <type>

<field>: <type>

OUTPUT

<field>: <type>

STATE

<stateField>: <type>

EMITS

EventName(field, field)

CONSUMES

EventName

AnotherEvent

CHANNELS

- agent: <AgentName>

- agent: <OtherAgent>

- system: <SystemName>

RULES

- <rule 1>

- <rule 2>

All sections are optional except `INTENT` and at least one of INPUT/OUTPUT.

---

## 7. Semantics of Each Section

### **INPUT**

Data required to trigger this intent.

### **OUTPUT**

Data produced.

### **STATE**

Persistent or semi-persistent data associated with this capability.

### **EMITS**

Events this intent publishes.  

Events are formatted as:  

`EventName(field1, field2, ...)`

### **CONSUMES**

Events/signals this intent reacts to.  

Useful for agent-to-agent chaining.

### **CHANNELS**

Who/what is allowed to trigger or interact with this intent.

Types:

- `agent` — LLM agent

- `system` — external system

- `device` — IoT or embedded device

- `human` — explicit human call (optional)

Example:

CHANNELS

agent: BillingAgent

device: SmartPOS

human

### **RULES**

High-level semantic instructions for AI and compiler.

Examples:

RULES

if order.total > 0 then calculate invoice

validate order exists

ensure customer.isActive == true

compute tax based on region

return invoiceId, total

RULES are not imperative code;  

they are **semantic hints** for AI agents to generate the underlying implementation.

---

## 8. Full Example

INTENT EmitInvoice

INPUT

orderId: uuid

OUTPUT

invoiceId: uuid

total: money

STATE

retries: int

EMITS

InvoiceEmitted(orderId, invoiceId, total)

CONSUMES

OrderValidated

PaymentConfirmed

CHANNELS

- agent: BillingAgent

- system: ERP

- human

RULES

- validate order exists

- load order data

- compute invoice total

- persist invoice

- emit InvoiceEmitted

---

## 9. Example for Agent-to-Agent Interaction

INTENT DetectAnomaly

INPUT

metrics: json

OUTPUT

alert: boolean

EMITS

AnomalyDetected(metrics)

CHANNELS

- agent: RiskAgent

- device: SensorHub

RULES

- evaluate metrics using anomaly model

- if anomaly found then set alert = true

---

## 10. Reserved Keywords (v0.1)

- `INTENT`

- `INPUT`

- `OUTPUT`

- `STATE`

- `RULES`

- `EMITS`

- `CONSUMES`

- `CHANNELS`

- `agent`

- `system`

- `device`

- `human`

- `true`

- `false`

---

## 11. Language Design Notes (for AI agents)

- All section headers must be uppercase.  

- Indentation is semantic and must be preserved.  

- Lists use hyphens (`-`).  

- Rules are interpreted semantically, not literally.  

- Agents implementing Navri must preserve meaning, not syntax.  

---

## 12. Future Extensions (post v0.1)

- `POLICIES` (security, compliance, governance)  

- `EXCEPTIONS` (error semantics)  

- `EFFECTS` (side-effects)  

- `INTENT GROUPS`  

- Type system expansion  

- Agent capabilities auto-discovery  

---

## 13. Summary

NavriScript v0.1 defines a clear, AI-optimized semantic language for describing capabilities instead of code.

You define **what** the system should do.  

AI agents define **how** it is done.

This is the foundation of Navri as an **AI-native, intent-driven, agent-oriented architecture**.
