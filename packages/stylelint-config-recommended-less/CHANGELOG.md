# stylelint-config-recommended-less

## 5.1.0

### Minor Changes

- faadbaa: Update `postcss-less` to 8.1.0. Comments are no longer part of a rule's selector, and mixin names such as `.3()` or `#fff()` now parse.

## 5.0.1

### Patch Changes

- Update `stylelint-config-recommended` to 19.1.0 and `stylelint-config-standard` to 41.1.0
- e0996d3: Disable `value-no-invalid`, which reports valid Less operations such as `1 - @variable * 2` as invalid (#159)

## 5.0.0

### Major Changes

- 40df05f: Require `stylelint` 18 and Node.js `^22.22.2 || ^24.15.0 || >=26`. Update `postcss-less` to 7, `stylelint-config-recommended` to 19 and `stylelint-config-standard` to 41.

### Patch Changes

- Updated dependencies [40df05f]
  - stylelint-less@5.0.0

## 4.2.1

### Patch Changes

- e9cd35c: Remove unused dependencies.
- Updated dependencies [e9cd35c]
  - stylelint-less@4.2.1

## 4.2.0

### Minor Changes

- 3d6e4fa: chore: use catalog dependencies for `postcss`, `postcss-less` and `stylelint`.

### Patch Changes

- Updated dependencies [3d6e4fa]
  - stylelint-less@4.1.0

## 4.1.0

### Minor Changes

- 2495533: Ignore recommended rules that are incompatible with Less syntax (#104)

### Patch Changes

- ffcec38: npm: bump the production-dependencies group with 2 updates

## 4.0.1

### Patch Changes

- 858a8b1: feat: update stylelint-config-recommended and stylelint-config-standard to latest versions

## 4.0.0

### Major Changes

- 434280f: feat: export ESM configuration by default

### Patch Changes

- 571b3d4: chore: types and linter
- Updated dependencies [571b3d4]
- Updated dependencies [434280f]
- Updated dependencies [2da56ff]
  - stylelint-less@4.0.0

## 3.0.1

### Patch Changes

- f10f008: Fix compatibility with Stylelint 16
- Updated dependencies [f10f008]
  - stylelint-less@3.0.1

## 3.0.0

### Major Changes

- eafa8ea: Export ESM from packages

### Minor Changes

- 0ed0822: Update packages to stylelint 16

### Patch Changes

- 23251e1: Update dependencies to the latest version
- Updated dependencies [23251e1]
- Updated dependencies [0ed0822]
- Updated dependencies [eafa8ea]
  - stylelint-less@3.0.0

## 2.0.0

### Major Changes

- 09ae6bb: Move all the repositories into a monorepo (under the stylelint-less org)

### Patch Changes

- Updated dependencies [09ae6bb]
  - stylelint-less@2.0.0
