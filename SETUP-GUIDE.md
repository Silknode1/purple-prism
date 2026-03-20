# 🎯 SETUP GUIDE - Purple Prism + Lightpanda

**For**: Derayc  
**Goal**: Get Purple Prism with Lightpanda running locally, then push to GitHub  
**Time**: ~15 minutes

---

## ✅ CHECKLIST

### Phase 1: Local Setup (10 min)

- [ ] 1. Extract purple-prism-WITH-DEEP-RESEARCH.tar.gz
- [ ] 2. Download Lightpanda binary
- [ ] 3. Install npm dependencies
- [ ] 4. Add Anthropic API key
- [ ] 5. Test Lightpanda works
- [ ] 6. Test Deep Research Mode
- [ ] 7. Verify everything compiles

### Phase 2: GitHub Push (5 min)

- [ ] 8. Initialize git repo
- [ ] 9. Create .gitignore (already done)
- [ ] 10. Push to GitHub
- [ ] 11. Verify files uploaded correctly

### Phase 3: Show Antigravity

- [ ] 12. Share GitHub link
- [ ] 13. Demo Deep Research Mode
- [ ] 14. Get feedback 🚀

---

## 📋 DETAILED STEPS

### Step 1: Extract Project

```bash
cd ~/Downloads
tar -xzf purple-prism-WITH-DEEP-RESEARCH.tar.gz
cd purple-prism-fresh
```

**Verify structure:**
```bash
ls -la
# Should see: app/, lib/, bin/, public/, etc.
```

---

### Step 2: Download Lightpanda

**For Mac (M1/M2/M3):**
```bash
curl -L -o bin/lightpanda https://github.com/lightpanda-io/browser/releases/download/nightly/lightpanda-aarch64-macos
chmod +x bin/lightpanda
```

**Verify download:**
```bash
./bin/lightpanda --version
# Should output: Lightpanda x.x.x
```

**Test basic scraping:**
```bash
./bin/lightpanda fetch https://example.com
# Should output: HTML content
```

---

### Step 3: Install Dependencies

```bash
npm install
```

**Wait for completion** (~2-3 minutes)

---

### Step 4: Add API Key

**Edit `.env` file:**
```bash
nano .env
# Or use any editor you prefer
```

**Replace with your real key:**
```
ANTHROPIC_API_KEY=sk-ant-api03-YOUR_ACTUAL_KEY_HERE
```

**Save and close** (Ctrl+X, then Y, then Enter in nano)

---

### Step 5: Test Lightpanda Integration

**Run benchmark test:**
```bash
npx tsx test/lightpanda-benchmark.ts
```

**Expected output:**
```
🚀 Benchmarking Lightpanda parallel scraping...
🌐 Scraping 5 sites in parallel...
✅ Scraped 5 sites in 2847ms

📊 Results:
Total time: 2847ms
Average per site: 569ms
Successful: 4/5

✅ Benchmark complete!
```

**Note**: 4/5 success is fine (some sites may block headless browsers)

---

### Step 6: Start Dev Server

```bash
npm run dev
```

**Expected output:**
```
  ▲ Next.js 14.2.3
  - Local:        http://localhost:3000
  
✓ Ready in 2.1s
```

**Open browser**: http://localhost:3000

---

### Step 7: Test Deep Research Mode

**In the UI:**

1. Look for header button: "⚡ Deep Research OFF"
2. Click it → should change to "🌐 Deep Research ON" (purple glow)
3. Enter query: "Latest RISC-V developments 2026"
4. Click "🌐 Deep Research" button
5. Watch real-time output:
   ```
   🔮 Initializing Lightpanda Deep Research...
   🌐 Finding relevant sources...
   📊 Successfully scraped 3 sources:
   1. TechCrunch
   2. SiFive Blog
   3. Hacker News
   
   🤖 Synthesizing findings with Claude...
   [Comprehensive report appears]
   ```

**If this works**: You're DONE with local setup! ✅

---

### Step 8: Initialize Git Repo

```bash
# Still in purple-prism-fresh directory
git init
git add .
git commit -m "Initial commit: Purple Prism with Lightpanda integration"
```

---

### Step 9: Create GitHub Repo

**On GitHub.com:**
1. Go to https://github.com/new
2. Repository name: `purple-prism`
3. Description: "Multi-domain AI research with autonomous parallel browsing"
4. Public or Private: Your choice
5. DON'T initialize with README (we already have one)
6. Click "Create repository"

---

### Step 10: Push to GitHub

**Copy the commands GitHub shows you:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/purple-prism.git
git branch -M main
git push -u origin main
```

**Wait for upload** (~1-2 minutes for first push)

---

### Step 11: Verify Upload

**Check on GitHub:**
- Go to your repo URL
- Verify these files are present:
  - ✅ README.md
  - ✅ app/ directory
  - ✅ lib/lightpanda.ts
  - ✅ LIGHTPANDA-DEEP-DIVE.md
  - ✅ LIGHTPANDA-INTEGRATION.md
  - ❌ bin/lightpanda (should NOT be there - in .gitignore)
  - ❌ .env (should NOT be there - in .gitignore)
  - ❌ node_modules/ (should NOT be there - in .gitignore)

**If bin/lightpanda IS there:**
```bash
# Remove it and re-commit
git rm -r bin/lightpanda
git commit -m "Remove binary from git"
git push
```

---

## 🎯 WHAT TO SHOW ANTIGRAVITY

### 1. GitHub Repo Link
Share: `https://github.com/YOUR_USERNAME/purple-prism`

### 2. Key Features to Highlight

**Project Structure:**
- Modern Next.js 14 with TypeScript
- Custom Lightpanda integration (lib/lightpanda.ts)
- Deep Research API endpoint
- Comprehensive docs (3 markdown files)

**Technical Innovation:**
- Parallel browser automation (5 instances)
- 11x faster than Puppeteer
- 9x less memory
- Server-side execution (no user browser needed)

**UI Features:**
- Animated purple prism logo
- Video background with toggle
- Deep Research Mode switch
- Streaming results

### 3. Live Demo

**Option A: Show Local**
```bash
npm run dev
# Demo Deep Research Mode with real query
```

**Option B: Deploy to Netlify First**
```bash
npm run build
netlify deploy --prod
# Share live URL
```

---

## 🐛 TROUBLESHOOTING

### "lightpanda: command not found"
**Fix:**
```bash
chmod +x bin/lightpanda
# Verify: ./bin/lightpanda --version
```

### "Module not found: @/lib/lightpanda"
**Fix:** Already handled in tsconfig.json (paths configured)

### Deep Research returns empty results
**Fix:** Check `.env` has valid API key:
```bash
cat .env
# Should show: ANTHROPIC_API_KEY=sk-ant-xxx (real key)
```

### Lightpanda scraping fails
**Normal!** Some sites block headless browsers. 4/5 or 3/5 success rate is expected.

### Build errors
**Fix:**
```bash
rm -rf node_modules package-lock.json .next
npm install
npm run build
```

---

## 📊 EXPECTED RESULTS

**After completing all steps:**

✅ Purple Prism running locally on http://localhost:3000  
✅ Deep Research Mode functional with Lightpanda  
✅ Code pushed to GitHub (without binary or secrets)  
✅ Comprehensive docs uploaded  
✅ Ready to show Antigravity  

**Performance you should see:**
- Deep Research scraping: ~2-3 seconds for 5 sites
- Memory usage: ~120MB total (vs ~1GB with Puppeteer)
- UI response: Instant, smooth animations

---

## 🚀 NEXT STEPS AFTER GITHUB PUSH

### Immediate:
1. Show Antigravity the repo
2. Demo Deep Research Mode
3. Get feedback

### If Positive Feedback:
1. Deploy to production (Netlify)
2. Add custom domain (purpleprism.app or .io)
3. Announce on Twitter/Reddit

### Future Enhancements:
1. Better source discovery (integrate web search API)
2. Multi-agent research (3 Claude instances, different angles)
3. Export to PDF/DOCX
4. Voice input

---

## 💡 TALKING POINTS FOR ANTIGRAVITY

**The Innovation:**
> "Purple Prism is the first self-hosted AI research engine with autonomous parallel browsing. It uses Lightpanda - a headless browser built from scratch in Zig - to deploy 5 browsers simultaneously, scraping research sources in 2-3 seconds instead of the 15+ seconds traditional approaches take."

**The Market Gap:**
> "Perplexity searches and summarizes. ChatGPT has knowledge cutoffs. Purple Prism autonomously browses the live web, cross-references claims across multiple sources, and synthesizes findings - all while using 9x less memory than traditional browser automation."

**The Technical Edge:**
> "Lightpanda gives us 11x faster execution and enables running 5-10 parallel browsers on cheap servers. That's a massive cost advantage vs competitors who need expensive compute for Puppeteer/Playwright."

**The Vision:**
> "This is phase 1. Next: multi-agent research where 3 Claude instances investigate different angles simultaneously. Then: persistent knowledge graphs that learn from every query. We're building an autonomous research intelligence system, not just a better search engine."

---

**You're ready to ship!** 🔮✨

Any issues? Check the docs:
- LIGHTPANDA-DEEP-DIVE.md (technical analysis)
- LIGHTPANDA-INTEGRATION.md (integration guide)
- README.md (user-facing docs)
