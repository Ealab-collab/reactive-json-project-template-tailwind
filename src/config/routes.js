export const routeMapping = [
  { path: '/', rjbuild: '/pages/home.yaml' },
  { path: '/components-library', rjbuild: '/pages/components-library.yaml' },
  { path: '/profile/:id', rjbuild: '/pages/dynamic-page.yaml.example', dataUrl: '/content/profile/:id.json' },
  // Add or remove routes here according to your needs
  // Example: { path: '/about', rjbuild: '/pages/about.yaml' }
  // Example with component: { path: '/article/:id', component: Article }
]
