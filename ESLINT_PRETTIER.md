# ESLint & Prettier Setup Guide

This project is configured with ESLint and Prettier for code quality and consistent formatting.

## Scripts

### Linting

```bash
# Check for linting errors (without fixing)
npm run lint:check

# Fix auto-fixable linting errors
npm run lint
```

### Formatting

```bash
# Format all files with Prettier
npm run format
```

### Type Checking

```bash
# Run TypeScript type checking
npm run type-check
```

## Configuration Files

### ESLint (`eslint.config.js`)

Modern flat config format (ESLint v10+) with:

- Vue 3 recommended rules
- TypeScript ESLint support
- Prettier integration to avoid conflicts

**Key Rules:**

- Disables `vue/multi-word-component-names` for component naming flexibility
- Warns on unused variables (ignores `_` prefixed names)
- Strict TypeScript checking

### Prettier (`.prettierrc.json`)

Formatting configuration:

- **Semi-colons**: Disabled (`;` not added)
- **Single quotes**: Enabled
- **Print width**: 100 characters
- **Tab width**: 2 spaces
- **Trailing comma**: ES5 compatible
- **Arrow parens**: Always included

### VS Code Integration (`.vscode/settings.json`)

Automatic formatting on save with:

- Prettier as default formatter
- ESLint auto-fix on save
- Full support for Vue, TypeScript, JSON files

## IDE Setup

### VS Code Extensions (Recommended)

The project recommends installing:

1. **Prettier - Code formatter** (`esbenp.prettier-vscode`)
2. **ESLint** (`dbaeumer.vscode-eslint`)
3. **Vue - Official** (`Vue.volar`)

VS Code will prompt to install these when you open the project.

### Manual Installation

```bash
# Install in VS Code
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
code --install-extension Vue.volar
```

## Workflow

### Local Development

1. Make code changes
2. VS Code automatically:
   - Formats with Prettier
   - Fixes ESLint issues
   - Highlights errors/warnings

### Before Committing

```bash
# Check formatting and linting
npm run lint:check
npm run format -- --check

# Type checking
npm run type-check
```

### Pre-commit Hook (Optional)

To prevent committing code with issues, consider adding a pre-commit hook:

```bash
npm install --save-dev husky lint-staged

npx husky install
npx husky add .husky/pre-commit "npm run lint && npm run type-check"
```

Then add to `package.json`:

```json
{
  "lint-staged": {
    "*.{vue,js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.json": ["prettier --write"]
  }
}
```

## Troubleshooting

### ESLint not working in VS Code

1. Install the ESLint extension
2. Reload VS Code
3. Check that eslint is installed: `npm list eslint`

### Prettier conflicts with ESLint

- This setup includes `eslint-config-prettier` to disable conflicting rules
- Both tools are already configured to work together

### File not formatting on save

1. Ensure `.vscode/settings.json` exists in project
2. Check that Prettier extension is installed
3. Try running: `npm run format` manually
4. Reload VS Code window

## File Ignoring

### ESLint Ignores

Configured in `eslint.config.js`:

- `node_modules`
- `dist`
- `.git`
- `.vscode`
- `.idea`

### Prettier Ignores

Configured in `.prettierignore`:

- `node_modules`
- `dist`
- `*.log`
- `.DS_Store`
- `.env` files

## Running All Checks

Before deployment or publishing:

```bash
npm run lint
npm run type-check
npm run format
npm run build
```

This ensures your code is:
✅ Properly formatted
✅ Free of linting errors
✅ Type-safe
✅ Builds successfully
