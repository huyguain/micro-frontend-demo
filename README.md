# Micro Frontend Demo with Module Federation

This project demonstrates the implementation of micro frontend architecture using **Webpack 5 Module Federation** in an **Nx workspace** with **React**.

## 🏗️ Architecture

The project consists of three main applications:

- **Shell App** (Port 4200): Main host application that integrates micro frontends
- **MFE1** (Port 4201): First micro frontend application
- **MFE2** (Port 4202): Second micro frontend application

## 🚀 Features

- **Module Federation**: Webpack 5 Module Federation for dynamic module loading
- **Independent Development**: Each micro frontend can be developed independently
- **Shared Dependencies**: React, React DOM, and React Router are shared across applications
- **Modern UI**: Beautiful, responsive design with CSS modules
- **Routing**: React Router integration for seamless navigation

## 🛠️ Technology Stack

- **Framework**: React 19
- **Build Tool**: Webpack 5 with Module Federation
- **Workspace**: Nx
- **Styling**: SCSS with CSS Modules
- **Routing**: React Router DOM
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended 20+)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

#### Run Individual Applications

```bash
# Run shell app (host)
npm run dev:shell

# Run MFE1
npm run dev:mfe1

# Run MFE2
npm run dev:mfe2
```

#### Run All Applications Simultaneously

```bash
npm run dev:all
```

This will start all three applications on their respective ports:
- Shell: http://localhost:4200
- MFE1: http://localhost:4201
- MFE2: http://localhost:4202

### Building

#### Build Individual Applications

```bash
# Build shell app
npm run build:shell

# Build MFE1
npm run build:mfe1

# Build MFE2
npm run build:mfe2
```

#### Build All Applications

```bash
npm run build:all
```

## 🔧 Module Federation Configuration

### Shell App (Host)

The shell app is configured as a Module Federation host that consumes remote modules:

```javascript
new ModuleFederationPlugin({
  name: 'shell',
  remotes: {
    mfe1: 'mfe1@http://localhost:4201/remoteEntry.js',
    mfe2: 'mfe2@http://localhost:4202/remoteEntry.js',
  },
  shared: {
    react: { singleton: true, eager: true, requiredVersion: false },
    'react-dom': { singleton: true, eager: true, requiredVersion: false },
    'react-router-dom': { singleton: true, eager: true, requiredVersion: false },
  },
})
```

### Micro Frontends (Remotes)

Each micro frontend is configured as a Module Federation remote that exposes modules:

```javascript
new ModuleFederationPlugin({
  name: 'mfe1', // or 'mfe2'
  filename: 'remoteEntry.js',
  exposes: {
    './App': './src/app/app.tsx',
    './routes': './src/app/routes.tsx',
  },
  shared: {
    react: { singleton: true, eager: true, requiredVersion: false },
    'react-dom': { singleton: true, eager: true, requiredVersion: false },
    'react-router-dom': { singleton: true, eager: true, requiredVersion: false },
  },
})
```

## 🎨 UI Components

### Shell App
- Modern gradient header
- Navigation menu
- Feature cards showcasing micro frontends
- Responsive grid layout

### MFE1
- Blue-purple gradient theme
- Clean navigation
- Content pages with links

### MFE2
- Pink-red gradient theme
- Similar layout to MFE1
- Different color scheme for distinction

## 🔄 How It Works

1. **Shell App** loads and initializes Module Federation
2. **Remote modules** are loaded dynamically when needed
3. **Shared dependencies** ensure consistent versions across applications
4. **Lazy loading** provides optimal performance
5. **Independent routing** allows each micro frontend to handle its own routes

## 🚀 Benefits

- **Independent Development**: Teams can work on different micro frontends simultaneously
- **Technology Flexibility**: Each micro frontend can use different technologies
- **Scalability**: Easy to add new micro frontends
- **Performance**: Lazy loading and code splitting
- **Maintainability**: Smaller, focused codebases

## 🐛 Troubleshooting

### Common Issues

1. **Port Conflicts**: Ensure ports 4200, 4201, and 4202 are available
2. **Module Loading**: Check browser console for Module Federation errors
3. **Build Issues**: Clear node_modules and reinstall dependencies

### Debug Mode

Enable verbose logging in webpack configurations for debugging Module Federation issues.

## 📚 Learn More

- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Nx Documentation](https://nx.dev/)
- [React Documentation](https://react.dev/)
- [Micro Frontend Architecture](https://micro-frontends.org/)

## 🤝 Contributing

Feel free to contribute to this project by:
- Adding new micro frontends
- Improving the UI/UX
- Enhancing Module Federation configuration
- Adding tests and documentation

## 📄 License

This project is licensed under the MIT License.

## Run tasks

To run the dev server for your app, use:

```sh
npx nx serve shell
npx nx serve mfe1
npx nx serve mfe2
```

To create a production bundle:

```sh
npx nx build shell
npx nx build mfe1
npx nx build mfe2
```

To see all available targets to run for a project, run:

```sh
npx nx show project shell
npx nx show project mfe1
npx nx show project mfe2
```

These targets are either [inferred automatically](https://nx.dev/concepts/inferred-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) or defined in the `project.json` or `package.json` files.

[More about running tasks in the docs &raquo;](https://nx.dev/features/run-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Add new projects

While you could add new projects to your workspace manually, you might want to leverage [Nx plugins](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) and their [code generation](https://nx.dev/features/generate-code?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) feature.

Use the plugin's generator to create new projects.

To generate a new application, use:

```sh
npx nx g @nx/react:app demo
```

To generate a new library, use:

```sh
npx nx g @nx/react:lib mylib
```

You can use `npx nx list` to get a list of installed plugins. Then, run `npx nx list <plugin-name>` to learn about more specific capabilities of a particular plugin. Alternatively, [install Nx Console](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) to browse plugins and generators in your IDE.

[Learn more about Nx plugins &raquo;](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) | [Browse the plugin registry &raquo;](https://nx.dev/plugin-registry?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Set up CI!

### Step 1

To connect to Nx Cloud, run the following command:

```sh
npx nx connect
```

Connecting to Nx Cloud ensures a [fast and scalable CI](https://nx.dev/ci/intro/why-nx-cloud?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) pipeline. It includes features such as:

- [Remote caching](https://nx.dev/ci/features/remote-cache?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

### Step 2

Use the following command to configure a CI workflow for your workspace:

```sh
npx nx g ci-workflow
```

[Learn more about Nx on CI](https://nx.dev/ci/intro/ci-with-nx#ready-get-started-with-your-provider?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Install Nx Console

Nx Console is an editor extension that enriches your developer experience. It lets you run tasks, generate code, and improves code autocompletion in your IDE. It is available for VSCode and IntelliJ.

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Useful links

Learn more:

- [Learn more about this workspace setup](https://nx.dev/getting-started/tutorials/react-monorepo-tutorial?utm_source=nx_project&amp;utm_medium=readme&amp;utm_campaign=nx_projects)
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:
- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
