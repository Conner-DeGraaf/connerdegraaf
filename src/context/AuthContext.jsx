import { createContext, useContext, useEffect, useState } from "react";
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged} from 'firebase/auth'
import {collection, getDocs} from "firebase/firestore"
import { auth, db } from "../config/firebase";

const UserContext = createContext();


export const AuthContextProvider = ({children}) => {

    const [user, setUser] = useState({})

    const [messages, setMessages] = useState([])
    const messagesColRef = collection(db, "contacts")

    const signIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const logout = () => {
        return signOut(auth)
    }

    useEffect(() => {
        const getMessages = async () => {
            try{
                const data = await getDocs(messagesColRef)
                const exact = data.docs.map((doc) => ({
                    ...doc.data(), 
                    id: doc.id
                }))
                setMessages(exact)
                console.log(exact)
            }
            catch(err){
                console.error(err)
            }
        }

        getMessages();
    },[])

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log(currentUser)
            setUser(currentUser)

        })
        // return the function
        return () => {
            unsubscribe();
        };
    }, [])

    return (
        <UserContext.Provider value = {{signIn, user, logout, messages}}>
            {children}
        </UserContext.Provider>
    )
};

export const UserAuth = () => {
    return useContext(UserContext)
};
