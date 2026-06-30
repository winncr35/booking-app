
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './global.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import HomePage from '@/pages/home.tsx';
import UserPage from '@/pages/user.tsx';
import RegisterPage from '@/pages/register.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "users", element: <UserPage /> },
    ]

  },
  { path: 'register', element: <RegisterPage /> }
]);
createRoot(document.getElementById('root')!).render(

  <RouterProvider router={router} />

)
