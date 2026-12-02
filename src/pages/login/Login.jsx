import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import loginSchema from "./schemas/login-schema"
import { useState } from "react"

const Login = () => {
    const [isSubmit, setIsSubmit] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema)
    });

    const onSubmit = async (data) => {
        setIsSubmit(true)

        await new Promise(resolve => setTimeout(resolve, 5000))

        setIsSubmit(false)
        console.log(data)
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