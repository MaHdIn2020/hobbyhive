import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './layouts/MainLayout.jsx';
import Home from './layouts/Home.jsx';
import CreateGroups from './components/createGroups.jsx';
import DetailsCard from './pages/DetailsCard.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AuthProvider from './providers/AuthProvider.jsx';
import PrivateRoute from './providers/PrivateRoute.jsx';
import AllGroups from './pages/AllGroups.jsx';
import MyGroups from './components/myGroups.jsx';
import ErrorPage from './components/ErrorPage.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import UpdateGroup from './components/updateGroup.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => fetch('https://hobbyhive-server.vercel.app/groups'),
        Component: Home,
      },
      {
        path: '/createGroup',
        element: <PrivateRoute>
          <CreateGroups />
        </PrivateRoute>
      },
      {
        path: '/groups',
        loader: () => fetch('https://hobbyhive-server.vercel.app/groups'),
        Component: AllGroups
      },
      {
        path: '/myGroups',
        element: <PrivateRoute>
          <MyGroups />
        </PrivateRoute>
      },
      {
        path: '/updateGroup/:id',
        element: <PrivateRoute>
          <UpdateGroup />
        </PrivateRoute>
      }
    ]
  },
  {
    path: 'group/:id',
    loader: () => fetch('https://hobbyhive-server.vercel.app/groups'),
    Component: DetailsCard
  },
  {
    path: "/auth",
    hydrateFallbackElement: <LoadingSpinner />,
    children: [
      {
        path: "login",
        Component: Login
      },
      {
        path: "register",
        Component: Register
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
