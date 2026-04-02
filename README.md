# GitPro

## Description

A GitHub-focused web app where users log in via Personal Access Tokens (PATs) to search profiles, view detailed user info, and explore suggested accounts. It offers dedicated profile pages and seamless navigation across login, search, suggestions, and profile views with responsive design.

## Technical Requirements

1. React
2. Redux-toolkit
3. React Router
4. Styled component
5. MUI
6. Typescript

## Getting Started

1. Clone the project

```bash
git clone

```

2. Install correct Node version using.nvmrc

```bash
nvm use
```

3. Download all the dependencies

```bash
yarn install
```

4. Run development server

```bash
yarn dev
```

5. Run for build

```bash
yarn build
```

6. Run preview

```bash
yarn preview
```

7. Command for formatting

```bash
yarn format
```

8. Command for linting

```bash
yarn lint
```

9. Command for fixing linting error

```bash
yarn lint:fix
```

10. Command for type checking

```bash
yarn typecheck
```

## Structure

```
└── 📁src
    └── 📁assets
        └── 📁icons
        └── 📁images
    └── 📁components
        └── 📁Card
        └── 📁CtaButton
        └── 📁Error
        └── 📁ErrorBoundary
        └── 📁InfoBadge
        └── 📁InfoLink
        └── 📁ListItem
        └── 📁ProtectedComponent
        └── 📁SearchBar
        └── 📁SnackbarAlert
        └── 📁Table
            └── 📁columnTemplates
                └── 📁BoldText
                └── 📁ChipText
                └── 📁IconText
                └── 📁MultipleChips
                └── 📁NumberText
                └── 📁SmallGreyText
        └── 📁TabPanel
    └── 📁constants
        └── 📁breakpoints
        └── 📁colors
        └── 📁commonConstants
        └── 📁routes
        └── 📁typography
    └── 📁containers
        └── 📁Error
        └── 📁FollowersList
        └── 📁FollowingList
        └── 📁Header
        └── 📁Login
        └── 📁RepositoriesTable
        └── 📁suggestions
        └── 📁UserMenu
        └── 📁UserProfile
    └── 📁hooks
    └── 📁layouts
        └── 📁AppLayout
    └── 📁redux
        └── 📁services
            └── 📁userApi
        └── 📁slices
            └── 📁authentication
            └── 📁snackbar
        └── 📁store
    └── 📁routes
    └── 📁scenes
        └── 📁Error
        └── 📁Login
        └── 📁Suggestions
        └── 📁User
    └── 📁theme
    └── 📁utils
    └── App.tsx
    └── main.tsx
    └── vite-env.d.ts
```
