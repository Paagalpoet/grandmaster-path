# Optional: Enable Real Stockfish 19 Lite (~1.7 MB, Offline WASM!)

Your app works **100% offline** already. Adding **Stockfish 19 Lite Single-Threaded** adds only **~1.7 MB**, needs **zero Netlify header changes**, and upgrades **`📊 Top-3`**, **`📊 Review`**, and **`🐟 Stockfish`** to **Stockfish 19**!

### One Copy-Paste Command (Mac Terminal)
```bash
cd /Users/puneetsharma/.gemini/antigravity/scratch/chess-mastery-academy/stockfish
npm pack stockfish@latest
tar -xzf stockfish-*.tgz
find package -name "*lite-single*" -exec cp {} . \;
rm -rf package stockfish-*.tgz
ls -lh
```

You should see two files right inside `stockfish/`:
- `stockfish-19-lite-single.js`
- `stockfish-19-lite-single.wasm`

### Then push once to GitHub:
```bash
cd /Users/puneetsharma/.gemini/antigravity/scratch/chess-mastery-academy
git add -A
git commit -m "Enable Stockfish 19 Lite offline WASM"
git push
```

Netlify auto-deploys in ~10 seconds — reopen **GM Path** on your Android phone once online, tap **`🐟 Stockfish`**, and enjoy real Stockfish 19 offline!
