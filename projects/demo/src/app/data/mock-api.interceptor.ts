import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of } from 'rxjs';

/**
 * Backend simulado de la demo:
 * - `/api-demo/eps` responde `{ result: { objects: [{ nombre, valor }] } }`.
 * - `/api-demo/paises-choice` simula un endpoint `choice` paginado por
 *   `$page` / `$size`, con búsqueda `search` y filtro de labels por `value`
 *   (single o múltiples valores repetidos).
 */
export const mockEpsInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.method === 'GET' && req.url === '/api-demo/eps') {
    return of(
      new HttpResponse({
        status: 200,
        body: {
          result: {
            objects: [
              { nombre: 'Sura EPS', valor: 'sura' },
              { nombre: 'Sanitas EPS', valor: 'sanitas' },
              { nombre: 'Nueva EPS', valor: 'nueva-eps' },
            ],
          },
        },
      }),
    ).pipe(delay(600));
  }
  if (req.method === 'GET' && req.url === '/api-demo/paises-choice') {
    const values = req.params.getAll('value') ?? [];
    const search = (req.params.get('search') ?? '').trim().toLowerCase();
    const size = Math.max(1, Number(req.params.get('$size') ?? 10) || 10);
    const page = Math.max(1, Number(req.params.get('$page') ?? 1) || 1);
    let items = DEMO_PAISES;
    if (values.length) {
      const selected = new Set(values);
      items = items.filter((item) => selected.has(item.valor));
    }
    if (search) {
      items = items.filter(
        (item) =>
          item.nombre.toLowerCase().includes(search) ||
          item.valor.toLowerCase().includes(search),
      );
    }
    const start = (page - 1) * size;
    return of(
      new HttpResponse({
        status: 200,
        body: {
          result: {
            objects: items.slice(start, start + size),
            pagination: { $page: page, $size: size },
          },
        },
      }),
    ).pipe(delay(300));
  }
  return next(req);
};

const DEMO_PAISES: Array<{ nombre: string; valor: string }> = [
  { valor: 'CO', nombre: 'Colombia' },
  { valor: 'AR', nombre: 'Argentina' },
  { valor: 'BR', nombre: 'Brasil' },
  { valor: 'CL', nombre: 'Chile' },
  { valor: 'MX', nombre: 'México' },
  { valor: 'PE', nombre: 'Perú' },
  { valor: 'EC', nombre: 'Ecuador' },
  { valor: 'VE', nombre: 'Venezuela' },
  { valor: 'BO', nombre: 'Bolivia' },
  { valor: 'PY', nombre: 'Paraguay' },
  { valor: 'UY', nombre: 'Uruguay' },
  { valor: 'PA', nombre: 'Panamá' },
  { valor: 'CR', nombre: 'Costa Rica' },
  { valor: 'NI', nombre: 'Nicaragua' },
  { valor: 'HN', nombre: 'Honduras' },
  { valor: 'SV', nombre: 'El Salvador' },
  { valor: 'GT', nombre: 'Guatemala' },
  { valor: 'CU', nombre: 'Cuba' },
  { valor: 'DO', nombre: 'República Dominicana' },
  { valor: 'PR', nombre: 'Puerto Rico' },
  { valor: 'ES', nombre: 'España' },
  { valor: 'FR', nombre: 'Francia' },
  { valor: 'DE', nombre: 'Alemania' },
  { valor: 'IT', nombre: 'Italia' },
  { valor: 'PT', nombre: 'Portugal' },
  { valor: 'GB', nombre: 'Reino Unido' },
  { valor: 'NL', nombre: 'Países Bajos' },
  { valor: 'BE', nombre: 'Bélgica' },
  { valor: 'CH', nombre: 'Suiza' },
  { valor: 'AT', nombre: 'Austria' },
  { valor: 'SE', nombre: 'Suecia' },
  { valor: 'NO', nombre: 'Noruega' },
  { valor: 'DK', nombre: 'Dinamarca' },
  { valor: 'FI', nombre: 'Finlandia' },
  { valor: 'PL', nombre: 'Polonia' },
  { valor: 'JP', nombre: 'Japón' },
  { valor: 'KR', nombre: 'Corea del Sur' },
  { valor: 'CN', nombre: 'China' },
  { valor: 'IN', nombre: 'India' },
  { valor: 'AU', nombre: 'Australia' },
  { valor: 'NZ', nombre: 'Nueva Zelanda' },
  { valor: 'CA', nombre: 'Canadá' },
  { valor: 'US', nombre: 'Estados Unidos' },
  { valor: 'ZA', nombre: 'Sudáfrica' },
  { valor: 'EG', nombre: 'Egipto' },
  { valor: 'MA', nombre: 'Marruecos' },
  { valor: 'NG', nombre: 'Nigeria' },
  { valor: 'KE', nombre: 'Kenia' },
  { valor: 'TR', nombre: 'Turquía' },
  { valor: 'GR', nombre: 'Grecia' },
  { valor: 'IE', nombre: 'Irlanda' },
  { valor: 'IS', nombre: 'Islandia' },
  { valor: 'CZ', nombre: 'Chequia' },
  { valor: 'HU', nombre: 'Hungría' },
  { valor: 'RO', nombre: 'Rumania' },
  { valor: 'BG', nombre: 'Bulgaria' },
  { valor: 'HR', nombre: 'Croacia' },
  { valor: 'RS', nombre: 'Serbia' },
  { valor: 'UA', nombre: 'Ucrania' },
  { valor: 'RU', nombre: 'Rusia' },
];
