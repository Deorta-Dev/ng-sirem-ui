/**
 * Ajusta el `package.json` que ng-packagr genera en `dist/`.
 *
 * ng-packagr reescribe el campo `exports` con los entry points de Angular, así
 * que la hoja de tokens (`sirem-theme.css`, copiada como asset) quedaría
 * inaccesible: cualquier resolutor moderno (Node, Vite, Tailwind…) respeta
 * `exports` y bloquea los subpaths no listados. Este script añade las dos
 * rutas documentadas y comprueba que el CSS está realmente en el paquete.
 *
 * Se ejecuta automáticamente al final de `npm run build:lib`.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist', 'deorta-sirem-ui');
const pkgPath = join(dist, 'package.json');

if (!existsSync(pkgPath)) {
  console.error(`No se encontró ${pkgPath}. Ejecuta antes "ng build deorta-sirem-ui".`);
  process.exit(1);
}

const THEME = 'src/lib/theme/sirem-theme.css';
const THEME_FILE = join(dist, ...THEME.split('/'));

if (!existsSync(THEME_FILE)) {
  console.error(`Falta ${THEME} en el paquete: revisa "assets" en ng-package.json.`);
  process.exit(1);
}

const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));

pkg.exports = {
  ...pkg.exports,
  // Ruta larga documentada…
  [`./${THEME}`]: `./${THEME}`,
  // …y alias corto para los consumidores.
  './theme.css': `./${THEME}`,
};

writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');

console.log(`package.json de dist actualizado: +exports de ${THEME} (y ./theme.css)`);
