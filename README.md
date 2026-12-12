# TOBAR Sport

Tienda de productos deportivos, solo frontend (React + TypeScript + Vite).

```bash
npm install
npm run dev      # desarrollo
npm run build    # versión de producción en dist/
```

## Arquitectura (Screaming Architecture / Package by Feature)

```
src/
  app/        composición de la página y layout (cabecera, pie)
  features/
    catalog/  productos, categorías, filtros y ficha de producto
    cart/     estado, persistencia, panel del carrito y pedido
    contact/  formulario y validación
    home/     portada y promoción
  shared/     configuración, componentes base y estilos globales
```

Cada funcionalidad expone solo lo de su `index.ts` (ESLint lo exige). Dependencias:
`app → features → shared`, y `cart → catalog`; el catálogo no conoce el carrito.

## Personalizar

- `src/shared/config.ts`: WhatsApp, correo, redes sociales, envío, cupones y moneda.
- `src/features/catalog/products.ts`: catálogo. Las fotos van en `public/img/`.

El carrito se guarda en `localStorage`. El pedido y el formulario de contacto se envían
abriendo WhatsApp (o el correo) con el texto ya escrito, porque no hay backend.
