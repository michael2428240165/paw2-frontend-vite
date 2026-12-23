import { createBrowserRouter, Navigate, redirect } from "react-router";
import PublicLayout from "../layouts/PublicLayout";
import ProtectedLayout from "../layouts/ProtectedLayout";
import http from "../utils/https";

function clearSession() {
    localStorage.removeItem('paw2-auth')
    localStorage.removeItem('paw2-user')
}

const router = createBrowserRouter([
    {
        id: 'root-user',
        path: "/",
        loader: async() => {
            const token = localStorage.getItem('paw2-auth')

            if(!token){
                throw redirect('/')
            }

            const storedUser = localStorage.getItem('paw2-user')
            let currentUser = null

            try {
                currentUser = storedUser ? JSON.parse(storedUser) : null
            } catch {
                clearSession()
                throw redirect('/')
            }

            return { token, currentUser }
        },
        Component: ProtectedLayout,
        children: [
            {
                path: "/home",
                loader: async () => {
                    if(!localStorage.getItem('paw2-auth')){
                        throw redirect('/')
                    }

                    try {
                        const response = await http.get('/fakultas')

                        console.log(response.data)

                        const data = response.data.data

                        if(!Array.isArray(data?.items)){
                            throw new Error('Format response fakultas harus memiliki data.items berupa array.')
                        }

                        return data
                    } catch (error) {
                        if(error.response?.status === 401){
                            clearSession()
                            throw redirect('/')
                        }

                        throw error
                    }
                },
                lazy: async () => {
                    const module = await import("../pages/home/home");

                    return {
                        Component: module.default
                    };
                }
            },
        ]
    },
    {
        path: '/',
        Component: PublicLayout,
        children: [
            {
                index: true,
                lazy: async() => {
                    const module = await import("../pages/login/Login")

                    return {
                        Component: module.default
                    }
                }
            },
            {
                path: "/about",
                lazy: async() => {
                    const module = await import("../pages/about/about")

                    return {
                        Component: module.default
                    }
                }
            },
            {
                path: "/register",
                lazy: async() => {
                    const module = await import("../pages/register/Register")

                    return {
                        Component: module.default
                    }
                }
            },
            {
                path: "/login",
                element: <Navigate to="/" replace />
            },
        ]
    },  
])

export default router