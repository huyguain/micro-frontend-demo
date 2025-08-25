# Micro Frontend Demo - Testing Guide

## 🚀 Quick Start

### Option 1: Using the Script (Recommended)
```bash
npm run dev:script
```

### Option 2: Using Concurrently
```bash
npm run dev:all
```

### Option 3: Manual Start
```bash
# Terminal 1 - Start MFE1
npm run dev:mfe1

# Terminal 2 - Start MFE2  
npm run dev:mfe2

# Terminal 3 - Start Shell (after MFE1 and MFE2 are running)
npm run dev:shell
```

## 🌐 Access Points

Once all servers are running, you can access:

- **Shell App**: http://localhost:4200
- **MFE1**: http://localhost:4201
- **MFE2**: http://localhost:4202

## 🧪 Testing the Integration

### 1. Navigate to Shell App
- Open http://localhost:4200
- You should see the main shell application with navigation

### 2. Test Micro Frontend Integration
- Click on "Micro Frontend 1" link
- The MFE1 application should load within the shell
- Navigate between MFE1 pages
- Click on "Micro Frontend 2" link
- The MFE2 application should load within the shell

### 3. Verify Module Federation
- Open browser developer tools
- Check the Console tab for Module Federation messages
- Check the Network tab for remoteEntry.js files being loaded

### 4. Test Independent Access
- Open http://localhost:4201 directly (MFE1 standalone)
- Open http://localhost:4202 directly (MFE2 standalone)
- Each should work independently

## 🔍 What to Look For

### Successful Integration
- ✅ Shell app loads without errors
- ✅ Navigation between micro frontends works
- ✅ Each micro frontend maintains its styling
- ✅ No console errors related to Module Federation

### Common Issues
- ❌ Port conflicts (ensure ports 4200, 4201, 4202 are free)
- ❌ Module Federation errors in console
- ❌ Styling conflicts between applications
- ❌ Routing issues

## 🛠️ Debugging

### Check Module Federation
```bash
# Check if remoteEntry.js files are generated
ls -la mfe1/dist/
ls -la mfe2/dist/
```

### Check Build Output
```bash
# Build all applications
npm run build:all

# Check for build errors
npm run build:shell
npm run build:mfe1
npm run build:mfe2
```

### Check Network Requests
- Open browser dev tools
- Go to Network tab
- Look for requests to remoteEntry.js files
- Verify they return 200 status codes

## 🎯 Expected Behavior

1. **Shell App**: Main navigation and layout
2. **MFE1 Integration**: Blue-purple theme, independent routing
3. **MFE2 Integration**: Pink-red theme, independent routing
4. **Shared State**: React Router navigation works across all apps
5. **Performance**: Lazy loading of micro frontends

## 🚀 Next Steps

After successful testing, you can:

1. **Add New Micro Frontends**: Follow the same pattern
2. **Customize Styling**: Modify CSS modules for each app
3. **Add Shared Components**: Create a shared component library
4. **Implement State Management**: Add Redux or Context for shared state
5. **Add Authentication**: Implement shared authentication across apps

## 📚 Resources

- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Nx Documentation](https://nx.dev/)
- [React Router](https://reactrouter.com/)
- [CSS Modules](https://github.com/css-modules/css-modules)
