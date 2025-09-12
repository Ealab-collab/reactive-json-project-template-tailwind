import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ReactiveJsonRoot } from '@ea-lab/reactive-json'
import { routeMapping } from './config/routes'
import { DynamicPage } from './components/DynamicPage'

function App() {
  return (
    <Router>
      <div>
        <div>
          <Routes>
            {routeMapping.map((route) => (
              route.component ? (
                <Route
                  key={route.path}
                  path={route.path}
                  element={<route.component />}
                />
              ) : route.dataUrl ? (
                <Route
                  key={route.path}
                  path={route.path}
                  element={
                    <DynamicPage
                      rjbuild={route.rjbuild}
                      dataUrl={route.dataUrl}
                    />
                  }
                />
              ) : (
                <Route
                  key={route.path}
                  path={route.path}
                  element={
                    <ReactiveJsonRoot
                      rjBuildUrl={route.rjbuild}
                      rjBuildFetchMethod="GET"
                    />
                  }
                />
              )
            ))}
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
