import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import PublicPreview from './pages/PublicPreview'

const router = createBrowserRouter([
  { path: '/', element: <div className="p-6">Public Preview Host</div> },
  { path: '/preview/:userId', element: <PublicPreview /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
