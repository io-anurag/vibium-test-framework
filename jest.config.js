module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/src'],
    testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
    transform: {
        '^.+\\.ts$': 'ts-jest',
    },
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/**/*.test.ts',
        '!src/**/*.spec.ts',
    ],
    coverageDirectory: 'coverage',
    verbose: true,
    testTimeout: 30000, // 30 seconds for browser tests
    maxWorkers: 3,
    reporters: [
        'default',
        [
            'jest-html-reporter',
            {
                pageTitle: 'Vibium E2E Test Report',
                outputPath: 'reports/test-report.html',
                includeFailureMsg: true,
                includeConsoleLog: true,
                dateFormat: 'yyyy-mm-dd HH:MM:ss',
                sort: 'status',
            },
        ],
    ],
};
