import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from '../layout/MainLayout';
import Books from '../books/Books';
import App from '../App';
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: "/books",
        element: <Books />,
      },
    ]

  },
]);

   

