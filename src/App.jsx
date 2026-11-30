import './App.scss'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Logement from './pages/Logement';
import NotFound from './pages/NotFound';


const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'about', element: <About /> },
            { path: 'logement/:id', element: <Logement /> },
            { path: '*', element: <NotFound /> },
        ]
    }
])

function App() {

  return <RouterProvider router={router}/>
}

export default App;