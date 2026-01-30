
import './App.css';
import { createBrowserRouter, RouterProvider} from "react-router-dom"
import {Home, About, Dashboard} from './Components/Pages/Index';

import React from 'react';
const router = createBrowserRouter(
  [
    {
      path : "/",
      element : <Home/>
    },
    {
      path : "/about",
      element : <About/>
    },
    {
      path: "/dashboard",
      element : <Dashboard/>
    }
  ]);
function App() {
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  );
}

export default App;
