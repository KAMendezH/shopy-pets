// REACT ROUTER
import { createBrowserRouter } from 'react-router';
// LAYOUTS
import SimpleLayout from '../assets/layouts/simpleLayout';
// PAGES
import App from '../App';
import Productos from '../assets/pages/productos';
import Adopciones from '../assets/pages/adopciones';

export const router = createBrowserRouter([
    {
        path: "/",
        index: true,
        element: <SimpleLayout><App/></SimpleLayout>
    },
    {
        path: "/productos",
        element: <SimpleLayout><Productos /></SimpleLayout> 
    },
    {
        path: "/adopciones",
        element: <SimpleLayout><Adopciones /></SimpleLayout>
    }
])

