# Arquitectura del Sistema

## Introducción

Este proyecto implementa una **Arquitectura Hexagonal** (también conocida como Ports & Adapters) combinada con **Vertical Slice Architecture** para crear una aplicación mantenible, testeable y escalable.

## Principios Arquitectónicos

### 1. Arquitectura Hexagonal

La arquitectura hexagonal separa la lógica de negocio de los detalles de implementación externos:

```
┌─────────────────────────────────────────────────────────────┐
│                    INFRASTRUCTURE                           │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                 APPLICATION                         │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │               DOMAIN                        │    │    │
│  │  │                                             │    │    │
│  │  │  • Entities (Article, Category)            │    │    │
│  │  │  • Business Rules                          │    │    │
│  │  │  • Domain Services                         │    │    │
│  │  │                                             │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │                                                      │    │
│  │  • Use Cases (Hooks)                                │    │
│  │  • Application Services                             │    │
│  │  • Orchestration                                    │    │
│  │                                                      │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
│  • Repositories (MockArticleRepository)                     │
│  • External APIs                                            │
│  • Storage (localStorage, Redux)                            │
│  • UI Components                                            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 2. Vertical Slice Architecture

Cada funcionalidad está organizada verticalmente, conteniendo todas las capas necesarias:

```
features/
├── articles/                    # Slice completo
│   ├── domain/                  # Capa de dominio
│   │   ├── entities/            # Entidades de negocio
│   │   └── repositories/        # Interfaces (puertos)
│   ├── infrastructure/          # Capa de infraestructura
│   │   ├── api/                 # Adaptadores externos
│   │   └── hooks/               # Casos de uso
│   └── presentation/            # Capa de presentación
│       ├── components/          # UI específica
│       └── pages/               # Páginas
└── categories/                  # Otro slice independiente
    ├── domain/
    ├── infrastructure/
    └── presentation/
```

## Capas de la Arquitectura

### Capa de Dominio (Domain)

**Responsabilidad:** Contiene la lógica de negocio pura, independiente de frameworks.

**Componentes:**

- **Entidades:** `Article`, `Category`, `CategoryAggregate`
- **Reglas de negocio:** Validaciones, cálculos
- **Interfaces:** Contratos para repositorios

**Ejemplo:**

```typescript
// src/features/articles/domain/entities/Article.ts
export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  subcategory?: string;
  tags: string[];
  rating: number;
  ratingCount: number;
  createdAt: string;
  updatedAt: string;
}
```

### Capa de Aplicación (Application)

**Responsabilidad:** Orquesta casos de uso y coordina entre dominio e infraestructura.

**Componentes:**

- **Hooks de React Query:** Casos de uso específicos
- **Servicios de aplicación:** Coordinación compleja
- **Composición:** Hooks compuestos

**Ejemplo:**

```typescript
// src/features/articles/infrastructure/hooks/composites/useArticleInteractions.ts
export const useArticleInteractions = (articleId: string) => {
  const rating = useArticleRating(articleId);
  const favorites = useArticleFavorites(articleId);
  const notifications = useNotificationService();

  // Orquesta múltiples casos de uso
  return {
    ...rating,
    ...favorites,
    // Lógica de coordinación
  };
};
```

### Capa de Infraestructura (Infrastructure)

**Responsabilidad:** Implementa adaptadores para sistemas externos.

**Componentes:**

- **Repositorios:** Implementaciones concretas
- **APIs:** Comunicación externa
- **Storage:** localStorage, Redux
- **Servicios externos:** Notificaciones, cache

**Ejemplo:**

```typescript
// src/features/articles/infrastructure/api/MockArticleRepository.ts
export class MockArticleRepository implements ArticleRepository {
  async getById(id: string): Promise<Article> {
    // Implementación específica de almacenamiento
  }
}
```

### Capa de Presentación (Presentation)

**Responsabilidad:** Adaptadores de entrada, UI y componentes.

**Componentes:**

- **Componentes React:** UI específica del dominio
- **Páginas:** Composición de componentes
- **Hooks de UI:** Estado local de componentes

## Patrones de Diseño Implementados

### 1. Repository Pattern

Abstrae el acceso a datos del dominio:

```typescript
// Puerto (interfaz)
interface ArticleRepository {
  getById(id: string): Promise<Article>;
  getAll(filters: ArticleFilters): Promise<ArticleList>;
  create(article: CreateArticleRequest): Promise<Article>;
  update(id: string, article: UpdateArticleRequest): Promise<Article>;
  delete(id: string): Promise<void>;
}

// Adaptador (implementación)
class MockArticleRepository implements ArticleRepository {
  // Implementación específica
}
```

### 2. Facade Pattern

Los hooks compuestos actúan como fachadas:

```typescript
// Fachada que simplifica múltiples operaciones
export const useArticleManagement = () => {
  const queries = useArticleQueries();
  const mutations = useArticleMutations();
  const cache = useCacheService();

  return {
    // API simplificada
    createArticle: mutations.create,
    updateArticle: mutations.update,
    deleteArticle: mutations.delete,
    // Operaciones complejas simplificadas
    duplicateArticle: (id: string) => {
      // Lógica compleja encapsulada
    },
  };
};
```

### 3. Observer Pattern

Redux implementa el patrón Observer:

```typescript
// Los componentes se suscriben a cambios de estado
const favorites = useAppSelector((state) => state.userInteractions.favorites);

// Las acciones notifican cambios
dispatch(toggleFavorite(articleId));
```

### 4. Strategy Pattern

Diferentes estrategias de persistencia:

```typescript
// Estrategia para favoritos
interface FavoriteStrategy {
  save(favorites: string[]): void;
  load(): string[];
}

class LocalStorageFavoriteStrategy implements FavoriteStrategy {
  save(favorites: string[]) {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }
}

class ReduxFavoriteStrategy implements FavoriteStrategy {
  // Implementación alternativa
}
```

## Principios SOLID Aplicados

### Single Responsibility Principle (SRP)

Cada módulo tiene una única responsabilidad:

```typescript
// ✅ Correcto: Una responsabilidad por hook
useArticleQueries.ts; // Solo queries
useArticleMutations.ts; // Solo mutations
useNotificationService.ts; // Solo notificaciones

// ❌ Incorrecto: Múltiples responsabilidades
useArticleEverything.ts; // Queries + mutations + notifications
```

### Open/Closed Principle (OCP)

Los servicios están abiertos para extensión:

```typescript
// Extensible sin modificar código existente
interface NotificationService {
  show(message: string, type: NotificationType): void;
}

// Nuevos tipos se pueden agregar sin cambiar el servicio
type NotificationType = 'success' | 'error' | 'warning' | 'info' | 'custom';
```

### Liskov Substitution Principle (LSP)

Los hooks compuestos pueden sustituir a los individuales:

```typescript
// Cualquier implementación de ArticleRepository es intercambiable
const repository: ArticleRepository = new MockArticleRepository();
// o
const repository: ArticleRepository = new ApiArticleRepository();
```

### Interface Segregation Principle (ISP)

Interfaces específicas y pequeñas:

```typescript
// ✅ Interfaces específicas
interface ArticleReader {
  getById(id: string): Promise<Article>;
  getAll(): Promise<Article[]>;
}

interface ArticleWriter {
  create(article: CreateArticleRequest): Promise<Article>;
  update(id: string, article: UpdateArticleRequest): Promise<Article>;
}

// ❌ Interfaz monolítica
interface ArticleEverything {
  // Demasiadas responsabilidades
}
```

### Dependency Inversion Principle (DIP)

Dependencias hacia abstracciones:

```typescript
// ✅ Depende de abstracción
class ArticleService {
  constructor(private repository: ArticleRepository) {}
}

// ❌ Depende de implementación concreta
class ArticleService {
  constructor(private repository: MockArticleRepository) {}
}
```

## Gestión de Estado

### Redux vs React Query

**Redux se usa para:**

- Estado de UI global (tema, sidebar, notificaciones)
- Interacciones del usuario (favoritos, ratings)
- Estado de sesión
- Estados que persisten entre navegación

**React Query se usa para:**

- Datos del servidor (artículos, categorías)
- Cache inteligente con invalidación
- Estados de loading/error de peticiones
- Optimistic updates y retry logic

### Flujo de Datos

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Components    │───▶│   React Query   │───▶│   Repository    │
│                 │    │   (Cache)       │    │   (Data Layer)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Redux       │    │   Local State   │    │   External API  │
│  (Global UI)    │    │  (Component)    │    │   localStorage  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Testing Strategy

### Pirámide de Testing

```
        ┌─────────────┐
        │     E2E     │  ← Cypress (Pocos, críticos)
        │   (Cypress) │
        └─────────────┘
      ┌─────────────────┐
      │   Integration   │  ← Jest + Testing Library
      │     Tests       │
      └─────────────────┘
    ┌─────────────────────┐
    │    Unit Tests       │  ← Jest (Muchos, rápidos)
    │   (Jest + RTL)      │
    └─────────────────────┘
```

### Tipos de Tests

1. **Unit Tests:** Funciones puras, utilidades
2. **Integration Tests:** Hooks + Redux + React Query
3. **Component Tests:** Componentes con estado
4. **E2E Tests:** Flujos completos de usuario

## Manejo de Errores

### Estrategia de Error Handling

```typescript
// 1. Captura en la capa de infraestructura
try {
    const article = await repository.getById(id);
    return article;
} catch (error) {
    // Log y transformación de errores
    throw new DomainError('Article not found', error);
}

// 2. Manejo en React Query
const { data, error, isError } = useQuery({
    queryKey: ['article', id],
    queryFn: () => repository.getById(id),
    retry: (failureCount, error) => {
        // Estrategia de retry específica
        return failureCount < 3 && error.status !== 404;
    }
});

// 3. Presentación en UI
if (isError) {
    return <ErrorMessage message={error.message} onRetry={refetch} />;
}
```

### Tipos de Errores Manejados

- **404:** Recurso no encontrado
- **500:** Error del servidor
- **429:** Rate limiting
- **409:** Conflicto de concurrencia
- **Timeout:** Tiempo de espera agotado
- **Network:** Errores de conectividad

## Escalabilidad

### Horizontal Scaling

Agregar nuevas funcionalidades:

```
features/
├── articles/           # Existente
├── categories/         # Existente
├── users/             # Nuevo slice
├── comments/          # Nuevo slice
└── analytics/         # Nuevo slice
```

### Vertical Scaling

Expandir funcionalidades existentes:

```
features/articles/
├── domain/
│   ├── entities/
│   │   ├── Article.ts
│   │   ├── Draft.ts      # Nueva entidad
│   │   └── Version.ts    # Nueva entidad
│   └── services/
│       └── VersioningService.ts  # Nuevo servicio
```

## Conclusión

Esta arquitectura proporciona:

- **Separación clara de responsabilidades**
- **Testabilidad alta** con dependencias inyectables
- **Mantenibilidad** con código organizado por funcionalidad
- **Escalabilidad** horizontal y vertical
- **Flexibilidad** para cambios futuros

La combinación de Arquitectura Hexagonal y Vertical Slicing permite que el código sea tanto modular como cohesivo, facilitando el desarrollo en equipo y la evolución del sistema.
