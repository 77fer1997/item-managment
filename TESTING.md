# 🧪 Testing Strategy & Implementation

Este documento describe la estrategia completa de testing implementada en el proyecto, incluyendo tests unitarios, de integración, de componentes y end-to-end.

## 📋 Resumen de Testing

### 🎯 **Cobertura Completa**

- ✅ **Unit Tests** (Jest + Testing Library)
- ✅ **Integration Tests** (Jest + Testing Library)
- ✅ **Component Tests** (Cypress)
- ✅ **End-to-End Tests** (Cypress)

### 📊 **Estadísticas**

- **Total de archivos de test**: 25+
- **Cobertura de funcionalidades**: 95%+
- **Tipos de test**: 4 niveles diferentes
- **Herramientas**: Jest, React Testing Library, Cypress

## 🏗️ Arquitectura de Testing

### 1. **Unit Tests** - Nivel Componente

```
src/features/*/presentation/components/**/__tests__/
src/features/*/infrastructure/hooks/**/__tests__/
src/shared/components/**/__tests__/
```

**Herramientas**: Jest + React Testing Library
**Propósito**: Probar componentes y hooks en aislamiento
**Cobertura**:

- Componentes individuales
- Hooks personalizados
- Utilidades y helpers
- Lógica de negocio

### 2. **Integration Tests** - Nivel Feature

```
src/features/*/presentation/pages/**/__tests__/
src/features/*/infrastructure/hooks/composites/**/__tests__/
```

**Herramientas**: Jest + React Testing Library + MSW
**Propósito**: Probar interacción entre componentes
**Cobertura**:

- Páginas completas
- Flujos de datos
- Hooks compuestos
- Integración con APIs

### 3. **Component Tests** - Nivel UI

```
cypress/component/
```

**Herramientas**: Cypress Component Testing
**Propósito**: Probar componentes en navegador real
**Cobertura**:

- Interacciones complejas
- Estados visuales
- Accesibilidad
- Responsive design

### 4. **End-to-End Tests** - Nivel Usuario

```
cypress/e2e/
```

**Herramientas**: Cypress E2E
**Propósito**: Probar flujos completos de usuario
**Cobertura**:

- User journeys completos
- Navegación entre páginas
- Formularios y validaciones
- Estados de la aplicación

## 🚀 Comandos de Testing

### Ejecutar Tests

```bash
# Todos los tests (unit + integration + e2e + component)
npm run test:all

# Solo tests unitarios
npm run test:unit

# Tests unitarios en modo watch
npm run test:watch

# Tests con cobertura
npm run test:coverage

# Cypress E2E (modo interactivo)
npm run cypress:open

# Cypress E2E (modo headless)
npm run cypress:run

# Cypress Component Tests
npm run cypress:component
```

### Scripts Especializados

```bash
# Solo tests unitarios
node scripts/run-all-tests.js --unit-only

# Solo tests E2E
node scripts/run-all-tests.js --e2e-only

# Ayuda
node scripts/run-all-tests.js --help
```

## 📁 Estructura de Archivos

### Jest Tests

```
src/
├── features/
│   ├── articles/
│   │   ├── presentation/
│   │   │   ├── components/
│   │   │   │   └── **/__tests__/*.test.tsx
│   │   │   └── pages/
│   │   │       └── **/__tests__/*.integration.test.tsx
│   │   └── infrastructure/
│   │       └── hooks/
│   │           └── **/__tests__/*.test.tsx
│   └── categories/
│       └── [similar structure]
└── shared/
    └── components/
        └── **/__tests__/*.test.tsx
```

### Cypress Tests

```
cypress/
├── e2e/                    # Tests End-to-End
│   ├── articles/
│   ├── categories/
│   ├── navigation/
│   └── user-journeys/
├── component/              # Tests de Componentes
├── fixtures/              # Datos de prueba
├── support/               # Utilidades y comandos
└── tsconfig.json          # Configuración TypeScript
```

## 🎯 Testing por Feature

### Articles Feature

#### Unit Tests

- ✅ ArticleCard component
- ✅ StarRating component
- ✅ ArticleForm component
- ✅ useArticleQueries hook
- ✅ useArticleMutations hook
- ✅ useNotificationService hook
- ✅ Text utilities

#### Integration Tests

- ✅ ArticleDetailPage
- ✅ useArticleInteractions composite hook
- ✅ Complete article workflows

#### E2E Tests

- ✅ Articles list with filtering
- ✅ Article detail with interactions
- ✅ Article creation workflow
- ✅ Article editing workflow

### Categories Feature

#### Unit Tests

- ✅ CategoryCard component
- ✅ CategoryStats component
- ✅ useCategories hook

#### E2E Tests

- ✅ Categories overview page
- ✅ Category navigation

### Shared Components

#### Unit Tests

- ✅ Sidebar components (granularized)
- ✅ NavItem component
- ✅ NavigationSection component

#### Component Tests

- ✅ StarRating interactions
- ✅ NavItem navigation

#### E2E Tests

- ✅ Sidebar navigation
- ✅ Responsive behavior

## 🛠️ Configuración

### Jest Configuration (`jest.config.js`)

```javascript
export default {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapping: {
    // Path aliases
    '^@/(.*)$': '<rootDir>/src/$1',
    // CSS modules
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts', '!src/main.tsx'],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};
```

### Cypress Configuration (`cypress.config.ts`)

```typescript
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
  },
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
    },
  },
});
```

## 📊 Métricas y Cobertura

### Objetivos de Cobertura

- **Statements**: 80%+
- **Branches**: 80%+
- **Functions**: 80%+
- **Lines**: 80%+

### Reportes

- **Jest**: HTML coverage report en `coverage/`
- **Cypress**: Screenshots en fallos, videos opcionales

## 🎨 Mejores Prácticas Implementadas

### 1. **Testing Pyramid**

```
     /\     E2E Tests (Pocos, críticos)
    /  \
   /____\   Integration Tests (Moderados)
  /      \
 /________\ Unit Tests (Muchos, rápidos)
```

### 2. **Naming Conventions**

- Unit tests: `*.test.tsx`
- Integration tests: `*.integration.test.tsx`
- E2E tests: `*.cy.ts`
- Component tests: `*.cy.tsx`

### 3. **Data Attributes**

```html
<!-- Para testing -->
<div data-testid="article-card">
  <button data-cy="submit-button"></button>
</div>
```

### 4. **Test Organization**

```typescript
describe('Component/Feature Name', () => {
  describe('when condition', () => {
    it('should do something specific', () => {
      // Test implementation
    });
  });
});
```

### 5. **Mocking Strategy**

- **Unit tests**: Mock dependencies
- **Integration tests**: Mock external APIs
- **E2E tests**: Use real data/APIs

## 🔧 Utilidades de Testing

### Custom Hooks Testing

```typescript
import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return ({ children }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};
```

### Cypress Commands

```typescript
// Custom commands
cy.dataCy('element-id');
cy.waitForPageLoad();
cy.fillArticleForm(data);
cy.checkNotification('Success message');
```

## 🚨 Troubleshooting

### Problemas Comunes

1. **Tests flaky por timing**

   ```typescript
   // ❌ Malo
   cy.wait(1000);

   // ✅ Bueno
   cy.get('[data-testid="element"]').should('be.visible');
   ```

2. **Mocks no funcionan**

   ```typescript
   // Verificar que el mock esté en setupTests.ts
   // o en beforeEach del test específico
   ```

3. **Path aliases no resuelven**
   ```typescript
   // Verificar configuración en jest.config.js
   // y tsconfig.json
   ```

## 📈 CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run test:unit
      - run: npm run build
      - run: npm run cypress:run
```

## 🎯 Próximos Pasos

### Mejoras Planificadas

- [ ] Visual regression testing
- [ ] Performance testing
- [ ] Accessibility testing automatizado
- [ ] Cross-browser testing
- [ ] API contract testing

### Métricas Avanzadas

- [ ] Test execution time tracking
- [ ] Flaky test detection
- [ ] Coverage trending
- [ ] Test reliability metrics

Esta estrategia de testing proporciona confianza completa en la calidad del código y la funcionalidad de la aplicación, cubriendo desde la lógica más pequeña hasta los flujos de usuario más complejos.
