# 🤖 Multi-Provider AI System

**Purple Prism supports multiple AI providers working together.**

Unlike other tools that force you into one model, Purple Prism lets you **bring 1-5 API keys** and unlock progressively more powerful features.

---

## 🎯 Supported Providers

| Provider | Model | Strengths | Get API Key |
|----------|-------|-----------|-------------|
| **Claude** (Anthropic) | Sonnet 4.5 | Best instruction following, great synthesis | [console.anthropic.com](https://console.anthropic.com) |
| **GPT-4** (OpenAI) | gpt-4-turbo-preview | Strong general reasoning | [platform.openai.com](https://platform.openai.com) |
| **Gemini** (Google) | gemini-pro | Multimodal, fast | [makersuite.google.com](https://makersuite.google.com/app/apikey) |

---

## 📊 Feature Progression

### With 1 Provider (Minimum)
```
✓ Deep Research Mode works
✓ Parallel web scraping
✓ AI synthesis
```

### With 2-3 Providers
```
✓ Automatic fallback (redundancy)
✓ Load balancing across APIs  
✓ Rate limit resilience
✓ 2-3x higher throughput
```

**Example Flow:**
```
Query: "Latest quantum computing breakthroughs"

Lightpanda scrapes 5 sites in parallel
→ Need 5 AI synthesis calls
→ Round-robin: Claude, GPT-4, Claude, GPT-4, Claude
→ All 5 processed simultaneously (instead of waiting for sequential Claude calls)
```

### With 4-5 Providers (Advanced)
```
✓ Parallel multi-model synthesis
✓ Cross-reference AI outputs
✓ Maximum throughput
✓ Ultimate redundancy
```

**Advanced Feature Unlocked:**
```
Query: "Impact of AI regulation on startups"

Purple Prism sends to ALL providers in parallel:
→ Claude analysis: [output 1]
→ GPT-4 analysis: [output 2]
→ Gemini analysis: [output 3]

Then synthesizes all 3 perspectives into one comprehensive report
showing where models agree/disagree
```

---

## ⚙️ Setup

### Step 1: Install Dependencies

**For Claude only** (included by default):
```bash
# Already installed
```

**For GPT-4** (optional):
```bash
npm install openai
```

**For Gemini** (optional):
```bash
npm install @google/generative-ai
```

### Step 2: Add API Keys

Edit `.env` file:

```bash
# Minimum (1 provider)
ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE

# Add more for advanced features
OPENAI_API_KEY=sk-YOUR_KEY_HERE
GOOGLE_API_KEY=YOUR_KEY_HERE
```

### Step 3: Restart Server

```bash
npm run dev
```

You'll see:
```
🤖 Initialized 3 AI provider(s): claude, openai, gemini
```

---

## 🔄 How It Works

### Load Balancing (Automatic)

When you have multiple providers, Purple Prism **automatically distributes** synthesis calls:

```typescript
// Call 1 → Claude
// Call 2 → GPT-4  
// Call 3 → Gemini
// Call 4 → Claude (round-robin back to start)
```

**Benefit**: 3x throughput with 3 providers vs 1 provider

### Automatic Fallback

If a provider fails (rate limit, API down, etc), Purple Prism **automatically tries the next one**:

```
Try Claude → Rate limited
→ Fallback to GPT-4 → Success
```

**Benefit**: 99.9% uptime even if one API has issues

### Parallel Multi-Model (Advanced)

For complex queries, send to **multiple AIs simultaneously**:

```typescript
// In future UI update:
[Toggle: "Multi-Model Analysis"]

// Sends same query to all providers
// Shows all responses + synthesis
```

---

## 💰 Cost Optimization Strategies

### Strategy 1: Single Provider (Cheapest)
```bash
# .env
ANTHROPIC_API_KEY=sk-ant-xxx
# Cost: ~$0.01-0.05 per deep research query
```

### Strategy 2: Primary + Fallback
```bash
# .env
ANTHROPIC_API_KEY=sk-ant-xxx  # Primary
OPENAI_API_KEY=sk-xxx         # Fallback only
# Cost: Same as single (fallback rarely used)
```

### Strategy 3: Load Balanced (Recommended)
```bash
# .env
ANTHROPIC_API_KEY=sk-ant-xxx
OPENAI_API_KEY=sk-xxx
GOOGLE_API_KEY=xxx
# Cost: ~$0.01-0.05 per query (distributed across providers)
# Benefit: 3x throughput, no single point of failure
```

### Strategy 4: Multi-Model Analysis (Premium)
```bash
# Send same query to all 3 models
# Cost: ~$0.03-0.15 per query (3x the calls)
# Benefit: Cross-referenced insights, highest quality
```

---

## 🎛️ Configuration

### Prefer Specific Provider

In `.env`:
```bash
PREFERRED_AI_PROVIDER=claude
```

Purple Prism will try this provider first, then fallback to others.

### Disable Providers Temporarily

Just remove or comment out API keys:
```bash
# OPENAI_API_KEY=sk-xxx  # Temporarily disabled
```

---

## 🧪 Testing

### Check Provider Status

Purple Prism logs which providers are active on startup:

```bash
npm run dev

# Output:
🤖 Initialized 3 AI provider(s): claude, openai, gemini
```

### Test Deep Research

1. Toggle Deep Research Mode ON
2. Enter query
3. Watch output:
   ```
   🤖 Using 3 AI provider(s) for synthesis...
   ✅ Synthesis by claude
   [Report appears]
   ```

### Test Fallback

1. Use invalid API key for Claude
2. Enter query
3. Watch automatic fallback:
   ```
   ❌ claude failed: Invalid API key
   🔄 Falling back to next available provider...
   ✅ Synthesis by openai (GPT-4)
   ```

---

## 🚀 Advanced: Parallel Multi-Model Synthesis

**Coming in v1.1**: UI toggle for multi-model analysis

**How it works**:
```
Query: "Should I invest in quantum computing stocks?"

Purple Prism sends to all providers:
┌─────────────────┐
│ Claude Analysis │ → Conservative: "High risk, early stage"
├─────────────────┤
│ GPT-4 Analysis  │ → Balanced: "Promising but speculative"
├─────────────────┤
│ Gemini Analysis │ → Optimistic: "Strong long-term potential"
└─────────────────┘

Then synthesizes:
"AI models show mixed sentiment on quantum computing stocks:
- All agree it's early stage and high risk
- Diverge on timeline (Claude: 10+ years, Gemini: 5 years)
- Consensus: Only invest what you can afford to lose"
```

**Use cases**:
- Critical business decisions
- Investment research
- Medical/health queries
- Complex technical comparisons

---

## ❓ FAQ

**Q: Do I need all 3 providers?**  
A: No! 1 provider (Claude) works great. More providers = more features.

**Q: Which provider is best?**  
A: Claude is excellent for research synthesis. GPT-4 is strong for reasoning. Gemini is fast. Try all 3!

**Q: Does this cost more?**  
A: Only if you enable multi-model analysis. Load balancing spreads cost across providers but total cost stays similar.

**Q: What if I only have Claude API key?**  
A: Everything works! You just won't get fallback/load balancing benefits.

**Q: Can I add Perplexity?**  
A: Not yet (Perplexity doesn't have a direct API). Coming in future versions.

**Q: Why not just use OpenRouter?**  
A: You can! But we give you more control over routing strategies and show you which model was used for transparency.

---

## 🔮 Roadmap

**v1.1** (Next):
- UI toggle for multi-model analysis
- Provider selection dropdown
- Cost tracking per query

**v1.2**:
- Smart routing (cheap models for simple queries, expensive for complex)
- Provider performance tracking
- Custom routing rules

**v2.0**:
- OpenRouter integration (50+ models)
- Custom model endpoints
- A/B testing different providers

---

**Current status**: Multi-provider support is **READY** in the codebase. Just add your API keys! 🚀
