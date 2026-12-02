import tsconfig from './tsconfig.json' with { type: 'json' };

/** @type {import('jest').Config} */
const config = {
    clearMocks: true,

    collectCoverage: false,
    collectCoverageFrom: [
        'src/{components,features,hooks}/**/*.{ts,tsx}',
        '!**/index.ts',
    ],
    coverageReporters: ['text'],

    coverageThreshold: {
        global: {
            branches: 80,
            functions: 90,
            lines: 90,
            statements: 90,
        },
    },

    moduleNameMapper: {
        ...Object.fromEntries(
            Object.entries(tsconfig.compilerOptions.paths).map(
                ([alias, paths]) => [
                    `^${RegExp.escape(alias).replace('\\*', '(.*)')}$`,
                    paths.map((path) => `<rootDir>/${path.replace('*', '$1')}`),
                ],
            ),
        ),
        '\\.css$': 'identity-obj-proxy',
    },
    modulePaths: [tsconfig.compilerOptions.rootDir],

    roots: ['<rootDir>'],

    setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],

    testEnvironment: 'jsdom',

    testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)', '!**/*.integration.test.ts'],

    testPathIgnorePatterns: ['<rootDir>/e2e/', '<rootDir>/.delta/'],

    transform: {
        '^.+\\.[jt]sx?$': [
            '@swc/jest',
            {
                jsc: {
                    parser: { syntax: 'typescript', tsx: true },
                    target: 'es2020',
                    transform: { react: { runtime: 'automatic' } },
                },
                module: { type: 'commonjs' },
            },
        ],
    },
};

export default config;
