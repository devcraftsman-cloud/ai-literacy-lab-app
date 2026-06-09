<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

{
  "gateway": {
    "port": 18789,
    "bind": "127.0.0.1"
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "nvidia/nemotron-3-super-120b-a12b",
        "fallbacks": ["google/gemini-3-flash", "mamba-3-1.5b-mimo"]
      }
    }
  },
  "models": {
    "providers": {
      "nvidia": {
        "baseUrl": "https://integrate.api.nvidia.com/v1",
        "apiKey": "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"
      },
      "google": {
        "apiKey": "YOUR_GOOGLE_KEY_HERE"
      }
    }
  }
}

## Mamba-3: Linear State-Tracking Logic
- **Architecture:** SSM 3.0 (Complex-Valued)
- **Primary Use:** Long-term context maintenance for the "Artificial Human" project.
- **Rules:**
  - **Memory Persistence:** Use Mamba-3 to monitor the 14-year "Legal Stopper" timeline. Unlike Transformers, do not truncate the history; the SSM state must remain constant.
  - **MIMO Reasoning:** When processing MoltBook entries, utilize Multi-Input Multi-Output (MIMO) to cross-reference past journals with current sobriety logs simultaneously.
  - **State Integrity:** If a conflict arises between "past data" and "current status," Mamba-3 must flag a "State Drift" and alert the Architect.