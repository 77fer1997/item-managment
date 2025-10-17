export default {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
    moduleNameMapper: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@/shared/(.*)$': '<rootDir>/src/shared/$1',
        '^@/features/(.*)$': '<rootDir>/src/features/$1',
        '^@/articles/(.*)$': '<rootDir>/src/features/articles/$1',
        '^@/categories/(.*)$': '<rootDir>/src/features/categories/$1',
        '^@/components/(.*)$': '<rootDir>/src/shared/components/$1',
        '^@/store/(.*)$': '<rootDir>/src/shared/infrastructure/store/$1',
        '^@/utils/(.*)$': '<rootDir>/src/shared/utils/$1',

    },
    transform: {
        '^.+\\.(ts|tsx)$': 'babel-jest',
    },
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    collectCoverageFrom: [
        'src/**/*.{ts,tsx}',
        '!src/**/*.d.ts',
        '!src/main.tsx',
        '!src/vite-env.d.ts',
    ],
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov', 'html'],
    testTimeout: 10000,
};