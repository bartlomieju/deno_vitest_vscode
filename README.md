1. `deno install`
2. Make sure `vitest` VSCode extension is installed
3. Open `Testing` panel in VSCode
4. Click `Debug Test` in `Testing` panel
5. Go to `Output` panel in VSCode and select `Vitest` from dropdown to see test output
6. The output should look like:
```
/Users/ib/.deno/bin/deno run -A --unstable-detect-cjs --inspect-brk=127.0.0.1:53078 --allow-all ./../../.vscode/extensions/vitest.explorer-1.36.0/dist/worker.js
error: the argument '--allow-all' cannot be used multiple times

Usage: deno run [OPTIONS] [SCRIPT_ARG]...

Process exited with code 1
```