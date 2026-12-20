/**
 * Publica `@deorta-dev/ng-sirem-ui` subiendo la versión automáticamente.
 *
 * Orden: compila (`build:lib`) → escribe la versión nueva en el
 * `package.json` de la librería y en el generado en `dist/` → publica desde
 * `dist/deorta-sirem-ui`. Si la compilación o la publicación fallan, ambos
 * `package.json` vuelven a su versión anterior, de modo que no se «gasta» un
 * número de versión.
 *
 * Uso:
 *   npm run publish:lib                 # patch: 0.1.2 → 0.1.3
 *   npm run publish:lib -- minor        # 0.1.2 → 0.2.0
 *   npm run publish:lib -- major        # 0.1.2 → 1.0.0
 *   npm run publish:lib -- 0.2.0-rc.1   # versión exacta
 *   npm run publish:lib -- --tag next   # dist-tag de npm (por defecto, latest)
 *   npm run publish:lib -- --dry-run    # compila y ensaya el publish
 *   npm run publish:lib -- --no-bump    # publica la versión actual
 *
 * `--dry-run` deja los `package.json` con la versión original. El script no
 * crea commit ni tag: eso queda a tu criterio tras revisar el resultado.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const libPkgPath = join(root, 'projects', 'deorta-sirem-ui', 'package.json');
const distDir = join(root, 'dist', 'deorta-sirem-ui');
const distPkgPath = join(distDir, 'package.json');
const isWindows = process.platform === 'win32';

const VERSION_RE = /^(\d+)\.(\d+)\.(\d+)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

function fail(message) {
  console.error(`\n✖ ${message}`);
  process.exit(1);
}

function printHelp() {
  console.log(`Sube la versión y publica @deorta-dev/ng-sirem-ui.

  npm run publish:lib                  patch (por defecto)
  npm run publish:lib -- minor         sube la minor
  npm run publish:lib -- major         sube la major
  npm run publish:lib -- 1.2.3-rc.1    versión exacta
  npm run publish:lib -- --tag next    dist-tag de npm
  npm run publish:lib -- --dry-run     compila y ensaya sin publicar
  npm run publish:lib -- --no-bump     publica la versión actual`);
}

function nextVersion(current, bump) {
  if (!VERSION_RE.test(current)) {
    fail(`La versión actual del package.json no es semver: ${current}`);
  }

  if (VERSION_RE.test(bump)) {
    if (bump === current) {
      fail(`La versión ${bump} ya es la actual: elige otra o usa --no-bump.`);
    }
    return bump;
  }

  const [major, minor, patch] = current.split('-')[0].split('+')[0].split('.').map(Number);
  switch (bump) {
    case 'patch':
      return `${major}.${minor}.${patch + 1}`;
    case 'minor':
      return `${major}.${minor + 1}.0`;
    case 'major':
      return `${major + 1}.0.0`;
    default:
      return fail(`Salto de versión no válido: ${bump} (patch, minor, major o X.Y.Z).`);
  }
}

function readVersion(path) {
  return JSON.parse(readFileSync(path, 'utf8')).version;
}

function writeVersion(path, version) {
  const pkg = JSON.parse(readFileSync(path, 'utf8'));
  pkg.version = version;
  writeFileSync(path, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
}

function npm(args, cwd = root) {
  const result = spawnSync('npm', args, {
    cwd,
    stdio: 'inherit',
    // En Windows `npm` es un .cmd y spawnSync necesita el shell.
    shell: isWindows,
  });
  if (result.error) {
    fail(`No se pudo ejecutar npm ${args.join(' ')}: ${result.error.message}`);
  }
  return result.status ?? 1;
}

function parseArgs(argv) {
  const options = { bump: 'patch', tag: null, dryRun: false, noBump: false };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--no-bump' || arg === '--keep-version') {
      options.noBump = true;
    } else if (arg === '--tag') {
      options.tag = argv[i + 1];
      if (!options.tag) fail('--tag necesita un valor (p. ej. --tag next).');
      i += 1;
    } else if (arg.startsWith('-')) {
      fail(`Opción desconocida: ${arg}. Usa --help para ver las disponibles.`);
    } else {
      options.bump = arg;
    }
  }

  return options;
}

const { bump, tag, dryRun, noBump } = parseArgs(process.argv.slice(2));

const current = readVersion(libPkgPath);
const next = noBump ? current : nextVersion(current, bump);

if (!noBump) {
  console.log(`\n▶ Versión: ${current} → ${next}`);
}
console.log('▶ Compilando la librería (npm run build:lib)…');

if (npm(['run', 'build:lib']) !== 0) {
  fail('La compilación falló: la versión no ha cambiado.');
}

if (!noBump) {
  writeVersion(libPkgPath, next);
  writeVersion(distPkgPath, next);
}

const publishArgs = ['publish'];
if (dryRun) publishArgs.push('--dry-run');
if (tag) publishArgs.push('--tag', tag);

console.log(`▶ npm ${publishArgs.join(' ')} (en dist/deorta-sirem-ui)…`);
const status = npm(publishArgs, distDir);

if (status !== 0) {
  if (!noBump) {
    // La publicación no llegó a completarse: devolvemos la versión anterior.
    writeVersion(libPkgPath, current);
    writeVersion(distPkgPath, current);
    fail(`La publicación falló (código ${status}): la versión sigue siendo ${current}.`);
  }
  process.exit(status);
}

if (dryRun) {
  if (!noBump) {
    // Un ensayo no debe dejar la versión subida en los package.json.
    writeVersion(libPkgPath, current);
    writeVersion(distPkgPath, current);
  }
  console.log(`\n✔ Ensayo completado: se publicaría ${next} (la versión sigue en ${current}).`);
} else {
  console.log(`\n✔ @deorta-dev/ng-sirem-ui ${next} publicada.`);
  console.log(`  Recuerda hacer commit de projects/deorta-sirem-ui/package.json y, si quieres, tag v${next}.`);
}
