module.exports = {
  forbidden: [
    {
      name: 'no-private-workspace-imports',
      severity: 'error',
      from: { path: '^src/' },
      to: { path: '^(?:[.][.]/|/|showcase/|[.]showcase-preview/|[.]claude/|[.]github/)' },
    },
    {
      name: 'only-showcase-lesson-modules',
      severity: 'error',
      from: { path: '^src/' },
      to: {
        path: '^src/mockData/lessons/',
        pathNot: '^src/mockData/lessons/(index[.]ts|diagrams[.]tsx)$',
      },
    },

    {
      name: 'no-circular-dependencies',
      severity: 'error',
      comment: 'Circular dependencies are prohibited.',
      from: {},
      to: {
        circular: true,
      },
    },
    {
      name: 'no-unresolved-imports',
      severity: 'error',
      from: {},
      to: {
        couldNotResolve: true,
      },
    },
    {
      name: 'shared-independent-of-routes',
      severity: 'error',
      from: {
        path: '^src/(components|providers|hooks|features|mockData|locales)/',
      },
      to: {
        path: '^src/app/',
      },
    },
    {
      name: 'data-independent-of-ui',
      severity: 'error',
      from: {
        path: '^src/(mockData|locales)/',
      },
      to: {
        path: '^src/(components|providers|hooks|features)/',
      },
    },
  ],
  options: {
    doNotFollow: {
      path: 'node_modules',
    },
    exclude: {
      path: '(^|/)(\\.next|coverage|node_modules)/',
    },
    tsConfig: {
      fileName: 'tsconfig.json',
    },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
    },
    tsPreCompilationDeps: true,
  },
};
