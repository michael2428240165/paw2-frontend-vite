import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import loginSchema from "./schemas/login-schema"
import { useState } from "react"
import { useNavigate } from "react-router"
import http from "../../utils/https"

const Login = () => {
    const navigate = useNavigate()
    const [isSubmit, setIsSubmit] = useState(false);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema)
    });

  const onSubmit = async (data) => {
    setIsSubmit(true)

    console.log(data)

    try {
      const response = await http.post("/login", {
        email: data.email,
        password: data.password
      })

      if (response.status === 200) {
        localStorage.setItem("paw2-auth", response.data?.data?.access_token)
        localStorage.setItem("paw2-user", JSON.stringify(response.data?.data?.user))
        // paw2-user

        navigate('/home')
      }

      console.log(response.data)
    } catch (error) {
      console.error(error)

      const apiErrors = error.response?.data?.errors

      if (apiErrors) {
        for (const field in apiErrors) {
          setError(field, {
            message: apiErrors[field]
          })
        }

        return
      }
    } finally {
      setIsSubmit(false)
    }
  }

    return <div className="flex w-full items-center justify-center">
        <div className="card card-border card-md min-w-md">
            <div className="card-body">
                <h2 className="card-title">Selamat Datang</h2>
                <p>Silahkan lengkapi form di bawah ini</p>

                <form onSubmit={handleSubmit(onSubmit)} className=" space-y-5">

                    <label className="floating-label flex flex-col">
                        <span>Email</span>
                        <input type="email"
                            placeholder="Masukkan email"
                            className="input input-md"
                            {...register('email')}
                        />
                        {
                            errors.email && (<p className='text-red-500'>
                                {errors.email.message}
                            </p>)
                        }
                    </label>

                    <label className="floating-label">
                        <span>Password</span>
                        <input type="password"
                            placeholder="Masukkan password"
                            className="input input-md"
                            {...register('password')}
                        />
                        {
                            errors.password && (<p className='text-red-500'>
                                {errors.password.message}
                            </p>)
                        }
                    </label>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmit}
                    >
                        {
                            isSubmit ? <span className="loading loading-spinner loading-xs"></span> : "Login Akun"
                        }
                    </button>
                    <button type="reset" className="btn btn-outline">
                        Reset
                    </button>
                </form>
            </div>
        </div>
    </div>
}

export default Login