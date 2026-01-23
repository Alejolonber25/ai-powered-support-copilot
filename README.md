# ai-powered-support-copilot

- **Python AI Microservice URL:** https://ai-powered-support-copilot.onrender.com
- **React Frontend URL:** https://dashing-alpaca-34b001.netlify.app

---

### Prompt Engineering Strategy

The prompt uses a domain-constrained and instruction-driven approach. All category and sentiment knowledge is explicitly injected into the prompt, enforcing a closed-world assumption and preventing hallucinations.

Spanish is used as the reasoning language to match the support domain, reducing internal translation overhead while still allowing multilingual input.

Clear prioritization rules guide the model to classify based on the root cause of the ticket, and a strict JSON schema enforced via a Pydantic output parser ensures deterministic, production-safe responses.
