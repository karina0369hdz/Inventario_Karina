import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ListPage from './pages/ListPage.jsx'
import CreatePage from './pages/CreatePage.jsx'
import EditPage from './pages/EditPage.jsx'
import DeletePage from './pages/DeletePage.jsx'


const router = createBrowserRouter([
{ path: '/', element: <ListPage /> },
{ path: '/nuevo', element: <CreatePage /> },
{ path: '/editar/:id', element: <EditPage /> },
{ path: '/eliminar/:id', element: <DeletePage /> },
])


createRoot(document.getElementById('app')).render(
<React.StrictMode>
<RouterProvider router={router} />
</React.StrictMode>
)