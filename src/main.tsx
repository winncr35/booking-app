
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './global.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import HomePage from './pages/home.tsx';
import UserPage from './pages/UserPage.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "user", element: <UserPage /> },
    ]

  },
]);
createRoot(document.getElementById('root')!).render(

  <RouterProvider router={router} />

)
