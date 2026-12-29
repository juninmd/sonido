#!/usr/bin/env node
// Monta um app do zero como quem usa o Sonido: empacota a biblioteca (npm pack), roda
// `sonido create`, instala, confere os tipos, gera o build e passa o `sonido lint --strict`.
// Depois, e2e/app.spec.ts abre o app em várias larguras. Uso: node scripts/e2e-app.mjs [--skip-build]
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const APP = join(ROOT, "e2e/.app");
const PACK = join(ROOT, "e2e/.pack");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const run = (cmd, args, cwd = ROOT) => {
  console.log(`\n$ ${cmd} ${args.join(" ")}`);
  if (process.platform === "win32" && cmd.endsWith(".cmd")) {
    execFileSync("cmd.exe", ["/d", "/c", "npm", ...args], { cwd, stdio: "inherit" });
  } else {
    execFileSync(cmd, args, { cwd, stdio: "inherit" });
  }
};

if (!process.argv.includes("--skip-build")) run(npm, ["run", "build"]);

rmSync(PACK, { recursive: true, force: true });
mkdirSync(PACK, { recursive: true });
run(npm, ["pack", "--pack-destination", PACK]);
const tarball = join(
  PACK,
  readdirSync(PACK).find((f) => f.endsWith(".tgz")),
);

rmSync(APP, { recursive: true, force: true });
run(process.execPath, ["cli/sonido.mjs", "create", APP, "--title", "Loja Sonido"]);

// O app instala esta versão do Sonido (o pacote recém-empacotado), não a publicada no npm.
const pkgFile = join(APP, "package.json");
const pkg = JSON.parse(readFileSync(pkgFile, "utf8"));
pkg.dependencies["@juninmd/sonido"] = `file:${tarball}`;
writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);

run(npm, ["install", "--no-audit", "--no-fund"], APP);
run(npm, ["run", "build"], APP);
run(process.execPath, ["node_modules/@juninmd/sonido/cli/sonido.mjs", "lint", "src", "--strict"], APP);
// O fluxo documentado no README continua depois do create: add de um componente e build de novo.
run(process.execPath, ["node_modules/@juninmd/sonido/cli/sonido.mjs", "add", "button"], APP);
writeFileSync(
  join(APP, "src/button-check.tsx"),
  'import { Button } from "@/components/ui/Button";\nexport { Button };\n',
);
writeFileSync(
  join(APP, "src/main.tsx"),
  `${readFileSync(join(APP, "src/main.tsx"), "utf8")}\nimport "./button-check";\n`,
);
run(npm, ["run", "build"], APP);
console.log("\nApp do zero: criado, tipado, construído e sem achados no lint. Rode os testes: playwright test -c e2e");
