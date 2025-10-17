# Sidebar Component

El componente Sidebar ha sido refactorizado siguiendo el principio de **Single Responsibility** y **composición de componentes** para mejorar la mantenibilidad y reutilización.

## Estructura de Componentes

```
Sidebar/
├── Sidebar.tsx                 # Componente principal (orquestador)
├── Sidebar.css                 # Estilos del sidebar
├── components/
│   ├── index.ts               # Barrel exports
│   ├── NavItem/               # Elemento de navegación reutilizable
│   │   ├── NavItem.tsx
│   │   └── __tests__/
│   │       └── NavItem.test.tsx
│   ├── NavigationSection/     # Sección de navegación principal
│   │   ├── NavigationSection.tsx
│   │   └── __tests__/
│   │       └── NavigationSection.test.tsx
│   ├── CategoriesSection/     # Sección de categorías
│   │   └── CategoriesSection.tsx
│   ├── CategoryGroup/         # Grupo de categoría con subcategorías
│   │   └── CategoryGroup.tsx
│   └── SubcategoryList/       # Lista de subcategorías
│       └── SubcategoryList.tsx
└── README.md                  # Esta documentación
```

## Responsabilidades de Cada Componente

### 🎯 Sidebar (Principal)

- **Responsabilidad**: Orquestar las secciones de navegación
- **Props**: `isOpen: boolean`
- **Función**: Contenedor principal que organiza las secciones

### 🔗 NavItem

- **Responsabilidad**: Elemento de navegación reutilizable con estado activo
- **Props**: `to, icon?, children, className?`
- **Función**: Link con detección automática de estado activo

### 📄 NavigationSection

- **Responsabilidad**: Enlaces principales de navegación (Articles, Categories, Create)
- **Props**: Ninguna
- **Función**: Sección estática con enlaces principales

### 📁 CategoriesSection

- **Responsabilidad**: Renderizar todas las categorías disponibles
- **Props**: Ninguna
- **Función**: Mapear categorías y renderizar CategoryGroup

### 📂 CategoryGroup

- **Responsabilidad**: Renderizar una categoría individual con sus subcategorías
- **Props**: `category: Category`
- **Función**: Link de categoría + lista de subcategorías

### 📋 SubcategoryList

- **Responsabilidad**: Renderizar lista de subcategorías de una categoría
- **Props**: `subcategories: Subcategory[], categoryId: string`
- **Función**: Lista de links de subcategorías con detección de estado activo

## Beneficios de la Refactorización

### ✅ Single Responsibility Principle

- Cada componente tiene una responsabilidad específica y bien definida
- Fácil de entender, mantener y testear

### ✅ Reutilización

- `NavItem` puede ser reutilizado en otras partes de la aplicación
- Componentes modulares y composables

### ✅ Testabilidad

- Cada componente puede ser testeado de forma aislada
- Tests más específicos y mantenibles

### ✅ Mantenibilidad

- Cambios en una funcionalidad específica solo afectan a su componente
- Código más limpio y organizado

### ✅ Escalabilidad

- Fácil agregar nuevas secciones o tipos de navegación
- Estructura preparada para crecimiento futuro

## Uso

```tsx
import { Sidebar } from './Sidebar';

// En el componente padre
<Sidebar isOpen={isSidebarOpen} />;
```

## Testing

Cada componente incluye tests unitarios que verifican:

- Renderizado correcto
- Props y comportamiento
- Estados activos
- Navegación

```bash
npm test -- --testPathPatterns="Sidebar"
```
