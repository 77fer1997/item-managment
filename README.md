# Article Management System

Una aplicación avanzada de gestión de artículos construida con React, Redux Toolkit, React Query y TypeScript, siguiendo principios de arquitectura hexagonal y vertical slicing.

## 🚀 Características

- ✅ **CRUD completo de artículos** con paginación y filtros
- ✅ **Sistema de categorías** con subcategorías
- ✅ **Rating persistente** - Una calificación por usuario
- ✅ **Favoritos persistentes** - Guardado en localStorage y Redux
- ✅ **Búsqueda avanzada** por título, contenido y autor
- ✅ **Responsive design** - Funciona en móvil y desktop
- ✅ **Tests comprehensivos** - Unitarios, integración y E2E

## 🏗️ Arquitectura

### Vertical Slicing

El proyecto está organizado siguiendo el patrón **Vertical Slice Architecture**, donde cada funcionalidad contiene todo lo necesario:

```
src/
├── features/                    # Slices verticales
│   ├── articles/               # Slice completo para artículos
│   │   ├── domain/             # Lógica de negocio
│   │   ├── infrastructure/     # Datos y servicios externos
│   │   │   ├── hooks/          # React Query hooks
│   │   │   │   ├── queries/    # Solo queries (SRP)
│   │   │   │   ├── mutations/  # Solo mutations (SRP)
│   │   │   │   ├── services/   # Servicios especializados (SRP)
│   │   │   │   └── composites/ # Hooks compuestos (Facade)
│   │   │   └── api/            # Repositorios
│   │   └── presentation/       # UI y componentes
│   │       ├── components/     # Componentes específicos
│   │       └── pages/          # Páginas de artículos
│   │
│   └── categories/             # Slice completo para categorías
│       ├── domain/             # Entidades y agregados
│       ├── infrastructure/     # Hooks y servicios
│       └── presentation/       # UI específica de categorías
│
└── shared/                     # Código compartido entre features
    ├── domain/                 # Entidades base y contratos
    ├── infrastructure/         # Store, servicios base
    ├── components/             # Componentes reutilizables
    └── utils/                  # Utilidades compartidas
```

### Arquitectura Hexagonal

Cada slice sigue los principios de arquitectura hexagonal:

- **Domain (Centro):** Entidades, reglas de negocio, interfaces
- **Application:** Casos de uso, coordinación
- **Infrastructure:** Adaptadores externos (API, localStorage, etc.)
- **Presentation:** Adaptadores de entrada (UI, componentes)

## 🛠️ Tecnologías

### Core

- **React 19** con Hooks
- **TypeScript** para type safety
- **Vite** para bundling y desarrollo

### Estado y Datos

- **Redux Toolkit** para estado global (UI, favoritos, interacciones)
- **React Query** para estado del servidor y cache
- **React Router** con rutas anidadas

### Testing

- **Jest** para tests unitarios e integración
- **Testing Library** para tests de componentes
- **Cypress** para tests E2E (configurado)

### Calidad de Código

- **ESLint + Prettier** para formateo
- **Path Aliases** para imports limpios
- **Principios SOLID** aplicados consistentemente

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

## 🧪 Testing

### Ejecutar Tests

```bash
# Tests unitarios
npm test

# Tests con coverage
npm run test:coverage

# Tests en modo watch
npm run test:watch

# Tests E2E con Cypress (requiere servidor corriendo)
npm run dev  # En una terminal
npm run cypress:open  # En otra terminal (interfaz gráfica)
npm run cypress:run   # Headless

# Reporte completo de todos los tests
npm run test:report
```

### Tipos de Tests Implementados

#### 1. Tests Unitarios (Jest + Testing Library)

- **Componentes:** StarRating, ArticleCard, ErrorMessage
- **Utilidades:** textUtils, dateUtils
- **Hooks:** useDebounce, useNotificationService
- **Servicios:** LocalStorageService

#### 2. Tests de Integración (Jest + Testing Library)

- **Hooks compuestos:** useArticleInteractions
- **Páginas completas:** ArticleDetailPage
- **Flujos Redux + React Query:** useArticleQueries

#### 3. Tests de Accesibilidad (Jest + jest-axe)

- **Cumplimiento WCAG:** Contraste, navegación por teclado
- **ARIA labels:** Elementos interactivos correctamente etiquetados
- **Estructura semántica:** Headings, landmarks, roles

#### 4. Tests E2E (Cypress)

- **Flujos completos:** Crear, editar, eliminar artículos
- **Casos de error:** Manejo de errores HTTP (404, 500, timeout)
- **Interacciones:** Rating, favoritos, navegación
- **Edge cases:** Validaciones, conflictos de concurrencia

### Manejo de Errores Testeado

Los tests cubren estos escenarios de error:

- **404 Not Found:** Artículo inexistente
- **500 Server Error:** Error interno del servidor
- **408 Timeout:** Tiempo de espera agotado
- **429 Rate Limiting:** Demasiadas peticiones
- **409 Conflict:** Modificación concurrente
- **Network Error:** Pérdida de conectividad
- **Malformed JSON:** Respuesta inválida

### Cobertura de Tests

```bash
# Generar reporte de cobertura
npm run test:coverage

# Ver reporte en navegador
open coverage/lcov-report/index.html
```

**Objetivos de cobertura:**

- **Statements:** >90%
- **Branches:** >85%
- **Functions:** >90%
- **Lines:** >90%

## 🎯 Decisiones Técnicas

### Redux vs React Query

**Redux se usa para:**

- Estado de UI global (tema, sidebar, notificaciones)
- Interacciones del usuario (favoritos, ratings)
- Estado de sesión del usuario
- Estados que necesitan persistir entre navegación

**React Query se usa para:**

- Datos del servidor (artículos, categorías)
- Cache inteligente con invalidación
- Estados de loading/error de peticiones HTTP
- Optimistic updates y retry logic

### Principios SOLID Aplicados

#### **Single Responsibility Principle (SRP)**

```typescript
// Cada hook tiene una responsabilidad específica
- useArticleQueries.ts     → Solo queries de artículos
- useArticleMutations.ts   → Solo mutations CRUD
- useNotificationService.ts → Solo gestión de notificaciones
- useCacheService.ts       → Solo gestión de cache
```

#### **Open/Closed Principle (OCP)**

```typescript
// Los servicios están abiertos para extensión
// Puedes agregar nuevos tipos de notificaciones sin modificar el servicio
```

#### **Liskov Substitution Principle (LSP)**

```typescript
// Los hooks compuestos pueden sustituir a los individuales
// useArticleManagement puede reemplazar múltiples hooks específicos
```

#### **Interface Segregation Principle (ISP)**

```typescript
// Los componentes solo reciben las props que necesitan
// ArticleCardHeader no recibe props de rating
```

#### **Dependency Inversion Principle (DIP)**

```typescript
// Los componentes dependen de abstracciones (barrel exports)
// No de implementaciones concretas
```

### Gestión de Favoritos y Rating

**Persistencia:** Los favoritos y ratings se guardan en:

1. **Redux** para estado inmediato de la aplicación
2. **localStorage** para persistencia entre sesiones
3. **Mock API** para simular backend

**Prevención de Spam:**

- Un usuario solo puede calificar una vez por artículo
- El estado se persiste para evitar múltiples calificaciones
- Feedback visual claro cuando ya has interactuado

### Path Aliases

```typescript
// Configurados en tsconfig.app.json, vite.config.ts y jest.config.js
"@/*": ["src/*"]                    // Raíz del proyecto
"@/shared/*": ["src/shared/*"]      // Código compartido
"@/features/*": ["src/features/*"]  // Features/slices
// Cada feature maneja sus propias entidades de dominio
```

**Beneficios:**

- Imports más limpios y legibles
- Refactoring más fácil
- Menos errores de rutas relativas
- Mejor experiencia de desarrollo

## 🧪 Cobertura de Tests

### Tests Unitarios

- **textUtils.test.ts** - Utilidades de texto
- **StarRating.test.tsx** - Componente de calificación
- **ArticleForm.test.tsx** - Formulario de artículos
- **useNotificationService.test.tsx** - Servicio de notificaciones

### Tests de Integración

- **useArticleQueries.test.tsx** - Queries de artículos
- **useArticleInteractions.integration.test.tsx** - Interacciones completas
- **ArticleCard.test.tsx** - Componente completo con estado
- **ArticleDetailPage.integration.test.tsx** - Página completa

### Tests E2E (Cypress)

- Flujo completo de creación de artículos
- Casos de error y edge cases
- Interacciones de usuario reales

## 🚀 Scripts Disponibles

```bash
npm run dev              # Servidor de desarrollo
npm run build            # Build de producción
npm run preview          # Preview del build
npm test                 # Ejecutar tests
npm run test:coverage    # Tests con coverage
npm run lint             # Linting con ESLint
npm run format           # Formateo con Prettier
npm run cypress:open     # Abrir Cypress UI
npm run cypress:run      # Ejecutar tests E2E
npm run update-imports   # Refactorizar imports a path aliases
```

## 📁 Estructura de Archivos

```
src/
├── features/
│   ├── articles/
│   │   ├── infrastructure/
│   │   │   ├── hooks/
│   │   │   │   ├── queries/           # useArticleQueries
│   │   │   │   ├── mutations/         # CRUD mutations
│   │   │   │   ├── services/          # Servicios especializados
│   │   │   │   ├── composites/        # Hooks compuestos
│   │   │   │   └── index.ts           # Barrel exports
│   │   │   └── api/                   # MockArticleRepository
│   │   └── presentation/
│   │       ├── components/
│   │       │   ├── ArticleCard/       # Componente modular
│   │       │   │   ├── components/    # Subcomponentes
│   │       │   │   ├── hooks/         # Lógica específica
│   │       │   │   ├── utils/         # Utilidades
│   │       │   │   └── __tests__/     # Tests unitarios
│   │       │   ├── StarRating/        # Sistema de calificación
│   │       │   └── ArticleForm/       # Formulario reutilizable
│   │       └── pages/                 # Páginas de artículos
│   │
│   └── categories/                    # Slice independiente
│       ├── domain/                    # CategoryAggregate
│       ├── infrastructure/            # Hooks y API
│       └── presentation/              # UI de categorías
│
└── shared/
    ├── domain/entities/               # Article, Category
    ├── infrastructure/
    │   ├── store/                     # Redux store y slices
    │   ├── query/                     # React Query config
    │   └── api/                       # Repositorios base
    ├── components/                    # Layout, Header, etc.
    └── utils/                         # dateUtils, etc.
```

## 🎨 Patrones de Diseño Utilizados

- **Vertical Slice Architecture** - Organización por funcionalidades
- **Hexagonal Architecture** - Separación de capas
- **Repository Pattern** - Abstracción de datos
- **Facade Pattern** - Hooks compuestos
- **Composition Pattern** - Componentes modulares
- **Observer Pattern** - Redux para estado reactivo

## 🔧 Configuración de Desarrollo

### ESLint + Prettier

Configurado para mantener consistencia de código y detectar errores temprano.

### Path Aliases

Configurados para mejorar la legibilidad y mantenibilidad del código.

### Hot Module Replacement

Vite configurado para recarga rápida durante desarrollo.

---

**Desarrollado siguiendo las mejores prácticas de React, TypeScript y arquitectura de software.**
