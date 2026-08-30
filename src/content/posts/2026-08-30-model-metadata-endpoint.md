---
title: "Model metadata: the missing /v1/models/{id}/metadata endpoint"
categories: Thoughts
tags: AI
excerpt: "OpenAI-compatible runtimes often know what their models can do — but almost none expose it in a standardized way. A single endpoint could replace the compatibility tables frameworks like AI SDK and LiteLLM maintain by hand."
---

I started building my first AI agent harness and ran into something surprising.

Almost every OpenAI-compatible provider exposes `/v1/models`, but almost none expose what a model can *actually* do.

Can it use tools? Stream? Accept audio? Support structured output? Which parameters are valid? What are the limits?

The client has no reliable way to know.

Instead, frameworks maintain their own registries of model capabilities. Projects like [AI SDK](https://github.com/vercel/ai) and [LiteLLM](https://github.com/BerriAI/litellm) have to maintain compatibility information that constantly needs updating.

That's a strange place for this knowledge to live.

---

The fix seems much simpler.

Keep `/v1/models` exactly as it is for compatibility, and add one endpoint:

```http
GET /v1/models/{id}/metadata
```

Return machine-readable metadata:

```json
{
  "id": "example-model",

  "capabilities": {
    "tools": true,
    "streaming": true,
    "vision": false,
    "audio": false,
    "structured_output": false
  },

  "limits": {
    "context_window": 32768,
    "max_output_tokens": 8192
  },

  "request_parameters": {
    "type": "object",
    "properties": {
      "temperature": {
        "type": "number",
        "minimum": 0,
        "maximum": 2
      },
      "max_tokens": {
        "type": "integer"
      },
      "top_p": {
        "type": "number"
      }
    }
  },

  "runtime": {
    "backend": "mlx-audio",
    "version": "0.1.0",
    "protocol": "openai-compatible"
  }
}
```

The metadata could describe:

* **capabilities** — tools, streaming, vision, audio, structured output
* **limits** — context window, max output tokens
* **request parameters** — as JSON Schema
* **protocol/runtime metadata** — when available

The runtime or serving layer often already knows most of this. We just don't expose it in a standardized way.

---

I'm implementing this in my [MLX-Audio fork](https://github.com/stan-kondrat/mlx-audio) first.

If more OpenAI-compatible runtimes adopted the same convention, agent frameworks could discover model capabilities instead of maintaining hardcoded compatibility tables.

### Existing examples

This isn't an entirely new problem. Similar issues already show up in OpenAI-compatible integrations:

* [AI SDK — Model Capabilities](https://github.com/vercel/ai/blob/main/content/docs/02-foundations/02-providers-and-models.mdx) — maintains a model-by-model capability matrix covering image input, object generation, tool usage, and tool streaming.
* [AI SDK — OpenAI Compatible Provider](https://github.com/vercel/ai/blob/main/packages/openai-compatible/README.md) — provides a generic provider abstraction for OpenAI-compatible APIs.
* [AI SDK issue #12461](https://github.com/vercel/ai/issues/12461) — discusses the brittleness of putting provider-specific options into a generic OpenAI-compatible provider.
* [AI SDK issue #11779](https://github.com/vercel/ai/issues/11779) — discusses cases where the OpenAI-compatible provider can impose limitations even when the underlying model supports additional capabilities.
