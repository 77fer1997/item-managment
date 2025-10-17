# Contributing to Article Management System

¡Gracias por tu interés en contribuir! Este documento te guía sobre cómo participar en el proyecto.

## 🚀 Cómo Contribuir

### 1. Fork del Repositorio

```bash
# Haz fork del repositorio en GitHub
# Luego clona tu fork
git clone https://github.com/TU_USUARIO/article-management-system.git
cd article-management-system
```

### 2. Configurar el Entorno

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar tests
npm test
```

### 3. Crear una Rama

```bash
# Crear rama para tu feature/fix
git checkout -b feature/nueva-funcionalidad
# o
git checkout -b fix/corregir-bug
```

### 4. Hacer Cambios

- Sigue las convenciones de código existentes
- Escribe tests para nuevas funcionalidades
- Asegúrate de que todos los tests pasen
- Actualiza la documentación si es necesario

### 5. Commit y Push

```bash
# Hacer commit con mensaje descriptivo
git add .
git commit -m "feat: agregar nueva funcionalidad de búsqueda"

# Push a tu fork
git push origin feature/nueva-funcionalidad
```

### 6. Crear Pull Request

- Ve a GitHub y crea un Pull Request
- Describe claramente los cambios realizados
- Incluye screenshots si hay cambios visuales

## 📋 Estándares de Código

### Convenciones de Commit

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Cambios de formato (no afectan lógica)
- `refactor:` Refactorización de código
- `test:` Agregar o modificar tests
- `chore:` Tareas de mantenimiento

### Estilo de Código

- Usar TypeScript para type safety
- Seguir principios SOLID
- Componentes funcionales con hooks
- Tests para nuevas funcionalidades
- Documentar funciones complejas

### Estructura de Archivos

```
src/features/nueva-feature/
├── domain/              # Entidades y lógica de negocio
├── infrastructure/      # Hooks, API, servicios
│   ├── hooks/
│   │   ├── queries/     # React Query queries
│   │   ├── mutations/   # React Query mutations
│   │   └── composites/  # Hooks compuestos
│   └── api/            # Repositorios
└── presentation/       # Componentes UI
    ├── components/     # Componentes específicos
    └── pages/         # Páginas
```

## 🧪 Testing

### Ejecutar Tests

```bash
# Tests unitarios
npm test

# Tests con coverage
npm run test:coverage

# Tests E2E
npm run cypress:run
```

### Tipos de Tests Requeridos

- **Unitarios:** Para utilidades y hooks
- **Integración:** Para componentes complejos
- **E2E:** Para flujos críticos de usuario

## 🐛 Reportar Bugs

### Antes de Reportar

1. Busca si el bug ya fue reportado
2. Verifica que sea reproducible
3. Prueba con la última versión

### Información a Incluir

- Descripción clara del problema
- Pasos para reproducir
- Comportamiento esperado vs actual
- Screenshots/videos si aplica
- Información del entorno (OS, browser, etc.)

## 💡 Sugerir Funcionalidades

### Proceso

1. Abre un Issue con la etiqueta "enhancement"
2. Describe claramente la funcionalidad
3. Explica el caso de uso y beneficios
4. Considera alternativas existentes

## 📝 Documentación

### Actualizar Documentación

- README.md para cambios generales
- Comentarios en código para lógica compleja
- Tests como documentación viva
- ARCHITECTURE.md para cambios arquitectónicos

## 🔍 Code Review

### Criterios de Revisión

- ✅ Funcionalidad correcta
- ✅ Tests incluidos y pasando
- ✅ Código legible y mantenible
- ✅ Sigue convenciones del proyecto
- ✅ Documentación actualizada
- ✅ Sin regresiones

### Proceso

1. El autor crea PR con descripción clara
2. Reviewers revisan código y funcionalidad
3. Se discuten cambios necesarios
4. Se aprueban cambios cuando están listos
5. Se hace merge a main

## 🚀 Release Process

### Versionado

Seguimos [Semantic Versioning](https://semver.org/):

- `MAJOR.MINOR.PATCH`
- MAJOR: Cambios incompatibles
- MINOR: Nueva funcionalidad compatible
- PATCH: Bug fixes compatibles

## 📞 Contacto

- Abre un Issue para preguntas técnicas
- Usa Discussions para preguntas generales
- Revisa la documentación existente primero

## 🙏 Reconocimientos

Todos los contribuidores serán reconocidos en el README del proyecto.

¡Gracias por contribuir! 🎉
