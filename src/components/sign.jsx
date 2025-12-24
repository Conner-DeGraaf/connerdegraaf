import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldError
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "./ui/button"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { UserAuth } from "../context/AuthContext.jsx"


export default function SingIn(){
    // set email and password
    const [email, setNewEmail] = useState('')
    const [password, setNewPassword] = useState('')

    //Form
    const {register, handleSubmit} = useForm()

    //UserAuth
    const {signIn, user, logout} = UserAuth()

    const onSubmitSignIn = async (d, e) => {
        try{
            await signIn(email, password)
            console.log('Signed In as Admin')
            e.target.reset()
        }
        catch(err){
            console.error(err.message)
        }
    }

    const onLogout = async () => {
        await logout()
        console.log("logged out")
    }

    return (
        <div className="flex flex-col justify-center pb-10">
            <form onSubmit={handleSubmit(onSubmitSignIn)} className="flex justify-center m-10">
                <FieldSet className="bg-black w-full h-auto max-w-xl border rounded-2xl p-10 ">
                    <FieldGroup>
                        <h2 className="text-[1.5em]">Sign In as Admin</h2>
                    </FieldGroup>
                    <FieldGroup>
                        <Field>
                            <FieldLabel>Email</FieldLabel>
                            <Input 
                            {...register("Email")}
                            type='text' 
                            placeholder="conner@example.com"
                            onChange={(e) => setNewEmail(e.target.value)}
                            />
                        </Field>

                        <Field>
                            <FieldLabel>Password</FieldLabel>
                            <Input 
                            {...register("Password")}
                            type='password' 
                            placeholder="********"
                            onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </Field>
                        
                    </FieldGroup>
                    <Button variant='secondary' type='submit' value='submit'>Submit</Button>
                </FieldSet>
            </form>
            {user && <Button variant='destructive' onClick={onLogout}>Logout</Button>}
        </div>
    )
}