# Cypress Testing Suite

Esta suite de tests de Cypress proporciona cobertura completa de end-to-end (E2E) y tests de componentes para la aplicación de gestión de artículos.

## 📁 Estructura de Tests

```
cypress/
├── e2e/                           # Tests End-to-End
│   ├── articles/                  # Tests de funcionalidad de artículos
│   │   ├── articles-list.cy.ts    # Lista de artículos
│   │   ├── article-detail.cy.ts   # Detalle de artículo
│   │   └── create-article.cy.ts   # Creación de artículos
│   ├── categories/                # Tests de categorías
│   │   └── categories-overview.cy.ts
│   ├── navigation/                # Tests de navegación
│   │   └── sidebar-navigation.cy.ts
│   └── user-journeys/            # Flujos completos de usuario
│       └── complete-article-workflow.cy.ts
├── component/                     # Tests de componentes
│   ├── StarRating.cy.tsx         # Componente de rating
│   └── NavItem.cy.tsx            # Elemento de navegación
├── fixtures/                      # Datos de prueba
│   ├── articles.json             # Datos de artículos
│   └── categories.json           # Datos de categorías
└── support/                       # Archivos de soporte
    ├── commands.ts               # Comandos personalizados
    ├── utils.ts                  # Utilidades de testing
    ├── e2e.ts                    # Configuración E2E
    └── component.ts              # Configuración componentes
```

## 🚀 Comandos Disponibles

### Ejecutar Tests

```bash
# Abrir Cypress UI (modo interactivo)
npm run cypress:open

# Ejecutar todos los tests en modo headless
npm run cypress:run

# Ejecutar tests específicos
npx cypress run --spec "cypress/e2e/articles/*.cy.ts"

# Ejecutar con navegador específico
npx cypress run --browser chrome

# Ejecutar tests de componentes
npx cypress run --component
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo (necesario para E2E)
npm run dev

# En otra terminal, abrir Cypress
npm run cypress:open
```

## 🧪 Tipos de Tests

### 1. Tests End-to-End (E2E)

Prueban flujos completos de usuario desde la perspectiva del navegador:

#### **Articles Tests**

- ✅ **Lista de artículos**: Visualización, filtrado, búsqueda, paginación
- ✅ **Detalle de artículo**: Visualización, rating, favoritos, edición, eliminación
- ✅ **Creación de artículos**: Formulario, validación, envío exitoso

#### **Categories Tests**

- ✅ **Vista general de categorías**: Estadísticas, navegación, cards de categorías

#### **Navigation Tests**

- ✅ **Navegación por sidebar**: Enlaces, estados activos, categorías, subcategorías

#### **User Journeys**

- ✅ **Flujo completo**: Crear → Ver → Editar → Calificar → Favorito → Eliminar

### 2. Tests de Componentes

Prueban componentes individuales de React en aislamiento:

- ✅ **StarRating**: Interacciones, estados, accesibilidad
- ✅ **NavItem**: Renderizado, navegación, props

## 🛠️ Comandos Personalizados

### Selectores de Datos

```typescript
// Seleccionar por data-cy attribute
cy.dataCy('article-card');
```

### Utilidades de Navegación

```typescript
// Esperar a que la página cargue completamente
cy.waitForPageLoad();

// Navegar usando el sidebar
cy.navigateViaSidebar('articles');
```

### Validación de Formularios

```typescript
// Llenar formulario de artículo
cy.fillArticleForm({
  title: 'Test Article',
  content: 'Content...',
  category: 'technology',
  author: 'Test Author',
  tags: 'test, cypress',
});
```

### Verificación de Notificaciones

```typescript
// Verificar notificación de éxito
cy.checkNotification('Article created successfully', 'success');
```

## 📊 Cobertura de Tests

### Funcionalidades Cubiertas

#### ✅ **Gestión de Artículos**

- Creación con validación completa
- Visualización de lista con filtros
- Detalle con todas las interacciones
- Edición y actualización
- Eliminación con confirmación
- Sistema de rating (1-5 estrellas)
- Sistema de favoritos

#### ✅ **Navegación**

- Sidebar responsivo
- Breadcrumbs
- Estados activos
- Navegación por categorías/subcategorías

#### ✅ **Categorías**

- Vista general con estadísticas
- Navegación a artículos por categoría
- Cards informativos

#### ✅ **UX/UI**

- Estados de carga
- Notificaciones de éxito/error
- Validación de formularios
- Responsive design
- Accesibilidad básica

### Escenarios de Error

- ✅ Validación de formularios vacíos
- ✅ Contenido demasiado corto
- ✅ Confirmación de eliminación
- ✅ Estados de carga y error

## 🎯 Mejores Prácticas Implementadas

### 1. **Data Attributes para Testing**

```html
<div data-testid="article-card">
  <h3 data-testid="article-title">Title</h3>
</div>
```

### 2. **Page Object Pattern**

```typescript
// Utilidades reutilizables en support/utils.ts
export const fillArticleForm = (data) => {
  /* ... */
};
```

### 3. **Fixtures para Datos**

```typescript
// Datos consistentes en fixtures/
cy.fixture('articles').then((articles) => {
  // Usar datos de prueba
});
```

### 4. **Comandos Personalizados**

```typescript
// Comandos reutilizables
Cypress.Commands.add('waitForPageLoad', () => {
  // Implementación
});
```

### 5. **Tests Independientes**

- Cada test es independiente
- Setup/teardown apropiado
- No dependencias entre tests

## 🔧 Configuración

### Cypress Config (`cypress.config.ts`)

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

### Variables de Entorno

- `CYPRESS_baseUrl`: URL base de la aplicación
- `CYPRESS_viewportWidth`: Ancho de viewport
- `CYPRESS_viewportHeight`: Alto de viewport

## 🚨 Troubleshooting

### Problemas Comunes

1. **Tests fallan por timeouts**

   ```typescript
   // Aumentar timeout específico
   cy.get('[data-testid="element"]', { timeout: 10000 });
   ```

2. **Elementos no encontrados**

   ```typescript
   // Esperar a que aparezca
   cy.get('[data-testid="element"]').should('be.visible');
   ```

3. **Tests flaky por timing**
   ```typescript
   // Usar waitForPageLoad
   cy.waitForPageLoad();
   ```

### Debug

```bash
# Ejecutar con debug
DEBUG=cypress:* npm run cypress:run

# Abrir DevTools en modo interactivo
# Usar cy.debug() en el test
```

## 📈 Métricas y Reporting

- **Screenshots**: Automáticos en fallos
- **Videos**: Deshabilitados por defecto (performance)
- **Reportes**: Consola con detalles de ejecución
- **Coverage**: Integrable con herramientas de cobertura

## 🔄 CI/CD Integration

```yaml
# Ejemplo para GitHub Actions
- name: Run Cypress Tests
  run: |
    npm run dev &
    npm run cypress:run
```

Esta suite de tests proporciona confianza en la calidad y funcionalidad de la aplicación, cubriendo tanto casos de uso normales como escenarios de error.
