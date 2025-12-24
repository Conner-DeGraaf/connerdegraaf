import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
import { Input } from  "@/components/ui/input" 
import { Button } from "@/components/ui/button"
import { Textarea } from "./ui/textarea.jsx";
import { db } from '../config/firebase.js';
import { getDocs, collection, addDoc } from 'firebase/firestore'
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"





export default function Contact(){
    //Get from Firestore
    const [contactList, setContactList] = useState([])

    //Get from site
    // Name
    const [newName, setNewName] = useState("")
    // Email
    const [newEmail, setNewEmail] = useState("")
    // Message
    const [newMessage, setNewMessage] = useState("")

    //Form
    const {register, handleSubmit} = useForm()

    // Contact collection reference
    const contactColRef = collection(db, 'contacts')

    // Get documents data from Firebase
    const getContacts = async () => {
        try{
            const data = await getDocs(contactColRef) 
            const exactData = data.docs.map((doc) => ({...doc.data()}))
            console.log(exactData)
            setContactList(exactData)
        }
        catch(e){
            console.error(e)
        }
    }

    // Retrieve from Firebase
    useEffect(() =>{getContacts()}, [])

    // Submit button for contact
    const onSubmitContact = async  (d, e) => {
        try{
        await addDoc(contactColRef, {name: newName, email: newEmail, message: newMessage})
        getContacts() // retieve after new document is added
        e.target.reset()
        console.log("Submited, and cleared")
        }
        catch(e){
            console.error(e)
        }

    }


    // Component
    return(
        <form onSubmit={handleSubmit(onSubmitContact)} className="w-full">
            <FieldSet className="bg-black w-full h-auto max-w-xl border rounded-2xl p-10 ">
                <FieldGroup>
                    <h2 className="text-[1.5em]">Get In Touch</h2>
                </FieldGroup>
                <FieldGroup>
                    <Field>
                        <FieldLabel>Name</FieldLabel>
                        <Input 
                        {...register("Name")} 
                        placeholder="Your Name" 
                        onChange={(e) => setNewName(e.target.value)}
                        type='text'
                        />
                    </Field>

                    <Field>
                        <FieldLabel>Email</FieldLabel>
                        <Input 
                        type='text' 
                        {...register("Email")} 
                        placeholder="c@example.com" 
                        onChange={(e) => setNewEmail(e.target.value)}
                        />
                    </Field>
                    <Field>
                        <FieldLabel>
                            Message
                        </FieldLabel>
                        <Textarea 
                        rows="4"
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Enter your message"/>

                    </Field>
                </FieldGroup>
                <Button variant="secondary" type="submit" value="submit">Submit</Button>
            </FieldSet>    
        </form>
    )
}