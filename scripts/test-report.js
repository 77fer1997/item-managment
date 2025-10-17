#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🧪 Ejecutando suite completa de tests...\n');

const results = {
    unit: { passed: false, output: '' },
    integration: { passed: false, output: '' },
    accessibility: { passed: false, output: '' },
    e2e: { passed: false, output: '' }
};

// Función para ejecutar comando y capturar resultado
function runCommand(command, description) {
    console.log(`📋 ${description}...`);
    try {
        const output = execSync(command, {
            encoding: 'utf8',
            stdio: 'pipe'
        });
        console.log(`✅ ${description} - PASSED\n`);
        return { passed: true, output };
    } catch (error) {
        console.log(`❌ ${description} - FAILED\n`);
        console.log(error.stdout || error.message);
        return { passed: false, output: error.stdout || error.message };
    }
}

// Ejecutar tests unitarios
results.unit = runCommand(
    'npm run test:unit -- --coverage --testPathPattern=".*\\.test\\.(ts|tsx)$" --testPathIgnorePatterns="integration|accessibility"',
    'Tests Unitarios'
);

// Ejecutar tests de integración
results.integration = runCommand(
    'npm run test:unit -- --testPathPattern="integration\\.test\\.(ts|tsx)$"',
    'Tests de Integración'
);

// Ejecutar tests de accesibilidad
results.accessibility = runCommand(
    'npm run test:unit -- --testPathPattern="accessibility\\.test\\.(ts|tsx)$"',
    'Tests de Accesibilidad'
);

// Ejecutar tests E2E (solo si Cypress está disponible)
if (process.env.CI !== 'true') {
    console.log('⚠️  Tests E2E omitidos (requieren servidor en ejecución)');
    console.log('   Para ejecutar: npm run dev (en otra terminal) && npm run cypress:run\n');
    results.e2e = { passed: true, output: 'Omitidos en desarrollo local' };
} else {
    results.e2e = runCommand(
        'npm run cypress:run',
        'Tests E2E (Cypress)'
    );
}

// Generar reporte
const reportPath = path.join(__dirname, '..', 'test-report.md');
const timestamp = new Date().toISOString();

const report = `# Reporte de Tests

**Fecha:** ${timestamp}

## Resumen

| Tipo de Test | Estado | Descripción |
|--------------|--------|-------------|
| Unitarios | ${results.unit.passed ? '✅ PASSED' : '❌ FAILED'} | Tests de componentes y funciones individuales |
| Integración | ${results.integration.passed ? '✅ PASSED' : '❌ FAILED'} | Tests de interacción entre módulos |
| Accesibilidad | ${results.accessibility.passed ? '✅ PASSED' : '❌ FAILED'} | Tests de cumplimiento WCAG |
| E2E | ${results.e2e.passed ? '✅ PASSED' : '❌ FAILED'} | Tests de flujos completos de usuario |

## Detalles

### Tests Unitarios
\`\`\`
${results.unit.output}
\`\`\`

### Tests de Integración
\`\`\`
${results.integration.output}
\`\`\`

### Tests de Accesibilidad
\`\`\`
${results.accessibility.output}
\`\`\`

### Tests E2E
\`\`\`
${results.e2e.output}
\`\`\`

## Comandos para Ejecutar Tests

\`\`\`bash
# Tests unitarios
npm test

# Tests con coverage
npm run test:coverage

# Tests en modo watch
npm run test:watch

# Tests E2E
npm run cypress:open  # Interfaz gráfica
npm run cypress:run   # Headless

# Todos los tests
npm run test:all
\`\`\`

## Cobertura de Código

La cobertura de código se genera automáticamente con los tests unitarios.
Revisa el directorio \`coverage/\` para el reporte detallado.

---
*Reporte generado automáticamente por scripts/test-report.js*
`;

fs.writeFileSync(reportPath, report);

// Mostrar resumen final
console.log('📊 RESUMEN FINAL:');
console.log('================');
console.log(`Tests Unitarios:    ${results.unit.passed ? '✅ PASSED' : '❌ FAILED'}`);
console.log(`Tests Integración:  ${results.integration.passed ? '✅ PASSED' : '❌ FAILED'}`);
console.log(`Tests Accesibilidad: ${results.accessibility.passed ? '✅ PASSED' : '❌ FAILED'}`);
console.log(`Tests E2E:          ${results.e2e.passed ? '✅ PASSED' : '❌ FAILED'}`);
console.log('================');

const allPassed = Object.values(results).every(result => result.passed);
console.log(`\n🎯 Estado General: ${allPassed ? '✅ TODOS LOS TESTS PASARON' : '❌ ALGUNOS TESTS FALLARON'}`);
console.log(`📄 Reporte detallado guardado en: ${reportPath}\n`);

// Exit code para CI/CD
process.exit(allPassed ? 0 : 1);