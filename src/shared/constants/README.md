# Constants

Este directorio contiene todas las constantes centralizadas de la aplicación para evitar valores hardcodeados y mejorar la mantenibilidad.

## Routes (`routes.ts`)

### 🎯 Propósito

Centralizar todas las rutas de la aplicación para evitar strings hardcodeados y facilitar el mantenimiento.

### 📋 Constantes Disponibles

#### `ROUTES`

Rutas estáticas y funciones para rutas dinámicas:

```typescript
// Rutas estáticas
ROUTES.HOME; // '/'
ROUTES.ARTICLES; // '/articles'
ROUTES.ARTICLES_NEW; // '/articles/new'
ROUTES.CATEGORIES; // '/categories'
ROUTES.CATEGORIES_MANAGE; // '/categories/manage'

// Rutas dinámicas (funciones)
ROUTES.ARTICLES_DETAIL(id); // '/articles/:id'
ROUTES.ARTICLES_EDIT(id); // '/articles/:id/edit'
ROUTES.ARTICLES_CATEGORY(categoryId); // '/articles/categories/:categoryId'
ROUTES.ARTICLES_CATEGORY_WITH_SUBCATEGORY(categoryId, subcategoryId);
```

#### `ROUTE_PATTERNS`

Patrones para React Router:

```typescript
ROUTE_PATTERNS.ARTICLES_DETAIL; // '/articles/:id'
ROUTE_PATTERNS.ARTICLES_EDIT; // '/articles/:id/edit'
ROUTE_PATTERNS.ARTICLES_CATEGORY; // '/articles/categories/:categoryId'
```

#### `NAVIGATION_ITEMS`

Configuración de elementos de navegación:

```typescript
[
  { to: ROUTES.ARTICLES, icon: '📄', label: 'All Articles' },
  { to: ROUTES.CATEGORIES, icon: '📁', label: 'Categories Overview' },
  { to: ROUTES.ARTICLES_NEW, icon: '➕', label: 'Create Article' },
];
```

### 🔧 Uso

#### En componentes de navegación:

```typescript
import { ROUTES } from '@/shared/constants';

// Link estático
<Link to={ROUTES.ARTICLES}>Articles</Link>

// Link dinámico
<Link to={ROUTES.ARTICLES_DETAIL(articleId)}>View Article</Link>

// Navegación programática
navigate(ROUTES.ARTICLES_CATEGORY(categoryId));
```

#### En React Router:

```typescript
import { ROUTES, ROUTE_PATTERNS } from '@/shared/constants';

<Routes>
  <Route path={ROUTES.HOME} element={<HomePage />} />
  <Route path={ROUTE_PATTERNS.ARTICLES_DETAIL} element={<ArticleDetailPage />} />
</Routes>
```

#### En tests:

```typescript
import { ROUTES } from '@/shared/constants';

expect(mockNavigate).toHaveBeenCalledWith(ROUTES.ARTICLES);
expect(link).toHaveAttribute('href', ROUTES.CATEGORIES);
```

### ✅ Beneficios

1. **Mantenibilidad**: Cambiar una ruta solo requiere actualizar una constante
2. **Consistencia**: Todas las rutas siguen el mismo patrón
3. **Autocompletado**: TypeScript proporciona autocompletado para las rutas
4. **Refactoring seguro**: Los IDEs pueden encontrar y reemplazar referencias
5. **Menos errores**: Elimina typos en rutas hardcodeadas
6. **Testabilidad**: Tests más legibles y mantenibles

### 🚫 Anti-patrones Eliminados

❌ **Antes** (hardcodeado):

```typescript
<Link to="/articles">Articles</Link>
navigate('/articles/categories/' + categoryId);
expect(mockNavigate).toHaveBeenCalledWith('/articles');
```

✅ **Después** (centralizado):

```typescript
<Link to={ROUTES.ARTICLES}>Articles</Link>
navigate(ROUTES.ARTICLES_CATEGORY(categoryId));
expect(mockNavigate).toHaveBeenCalledWith(ROUTES.ARTICLES);
```

### 🔄 Extensión

Para agregar nuevas rutas:

1. Agregar la constante en `ROUTES`
2. Si es dinámica, crear una función
3. Si es para React Router, agregar el patrón en `ROUTE_PATTERNS`
4. Actualizar la documentación

```typescript
export const ROUTES = {
  // ... rutas existentes
  NEW_FEATURE: '/new-feature',
  NEW_FEATURE_DETAIL: (id: string) => `/new-feature/${id}`,
} as const;
```
