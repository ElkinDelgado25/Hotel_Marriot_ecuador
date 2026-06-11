# Aurea Estates — Landing premium

Landing page de bienes raíces premium en Ecuador, modularizada con **React + Vite + TypeScript**.

> Proyecto migrado desde un único `index.html` monolítico a una arquitectura por componentes. La versión original queda preservada en el historial de git.

## Stack

- **React 18** + **TypeScript 5** (modo `strict`)
- **Vite 5** como bundler y dev server
- CSS dividido por componente (un `.css` por carpeta de componente, importado desde su `.tsx`)
- Sin librerías de UI: estilo propio con variables CSS y SVG inline

## Requisitos

- Node.js 18+
- npm 9+ (o pnpm / yarn)

## Instalación y desarrollo

```bash
npm install
npm run dev
```

El servidor abre en `http://localhost:5173`.

## Scripts

| Comando             | Qué hace                                      |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo con HMR                |
| `npm run build`     | Compila TypeScript y genera bundle en `dist/` |
| `npm run preview`   | Sirve el build de producción localmente       |
| `npm run type-check`| Solo chequeo de tipos (sin emitir)            |

## Estructura

```
.
├── index.html              # Entrada de Vite (mínima, solo monta #root)
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── main.tsx            # Bootstrap React
    ├── App.tsx             # Composición de la página
    ├── vite-env.d.ts
    ├── styles/
    │   └── globals.css     # Variables, base, utilidades (.btn, .glass, .container, etc.)
    ├── data/               # Datos tipados, separados de la vista
    │   ├── properties.ts
    │   ├── agents.ts
    │   ├── processSteps.ts
    │   └── tourFeatures.tsx
    └── components/
        ├── ui/             # Reutilizables (logo, librería de iconos SVG)
        │   ├── BrandLogo.tsx
        │   ├── BrandLogo.css
        │   └── Icons.tsx
        ├── Header/
        ├── Hero/
        ├── SocialProof/
        ├── Properties/     # Properties.tsx + PropertyCard.tsx
        ├── Tour/
        ├── Agents/         # Agents.tsx + AgentCard.tsx
        ├── Process/
        ├── Contact/        # Contact.tsx + ContactForm.tsx (formulario controlado)
        └── Footer/
```

## Decisiones de diseño

- **Estilos**: en lugar de CSS Modules se mantienen los nombres de clase originales y se dividen en archivos por componente. Esto preserva 1:1 la apariencia del HTML original sin tener que renombrar selectores.
- **Datos como módulos**: las listas (propiedades, agentes, pasos del proceso, features del tour) viven en `src/data/` con tipos exportados, listas para conectar a una API en el futuro.
- **Iconos**: todos los SVG inline pasaron a componentes en `src/components/ui/Icons.tsx`, importables y reutilizables.
- **Formulario**: `ContactForm` es un componente controlado con `useState`. El handler `onSubmit` está listo para conectar con tu API/CRM/email.

## Próximos pasos sugeridos

- Conectar `ContactForm` a un endpoint real (Formspree, Resend, tu backend, etc.)
- Mover las imágenes de Unsplash a un CDN propio o `public/` para mayor control
- Añadir routing (`react-router-dom`) si se quieren páginas de detalle de propiedad
- Añadir `eslint` + `prettier` para mantener consistencia de código
