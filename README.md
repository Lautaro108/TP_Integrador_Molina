# TP Final - SauceDemo (Playwright + TypeScript)

## Qué se agregó
- Enlaces sociales (X, Facebook, LinkedIn): `SauceFooter` + `SauceDemoSocialLinks.spec.ts`.
- Segundo escenario de compra en `data/saucedemo-checkout-scenarios.json`.
- Workflow de GitHub Actions que corre SauceDemo en cada Pull Request.

## Cómo ejecutar
```bash
npm ci
npx playwright install chromium
npm run test:saucedemo
```

## Cómo ver el reporte
- Local: `npx playwright show-report`
- En CI: en el Pull Request, pestaña **Checks** o **Actions**, abrir la corrida y descargar el artefacto **playwright-report** (sección *Artifacts*). Descomprimir y abrir `index.html`.

## Repetibilidad
- Los productos y datos de cliente están en el JSON, no en el test. No hay datos aleatorios.
- Los escenarios se ejecutan en el orden del archivo.
- Los importes esperados se copiaron del resumen real de la aplicación.
- Los enlaces externos se interceptan: el test no depende de que X, Facebook o LinkedIn estén disponibles.

## Notas
- `tsc --noEmit` reporta 2 errores preexistentes en `pages/booking` (fuera del alcance del TP).