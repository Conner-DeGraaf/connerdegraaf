import {UserAuth} from "../context/AuthContext.jsx"
import {Card, CardContent, CardFooter, CardHeader} from "../components/ui/card.jsx"


export default function ContactPage(){

    const {messages} = UserAuth()

    return(
        <div className="m-10 space-y-5">
            {messages.map((message) => (
                <Card key={message.id} className='bg-black'>
                    <CardHeader>
                        <h1>{message.name}</h1>
                    </CardHeader>
                    <CardContent>
                        <p>{message.message}</p>
                    </CardContent>
                    <CardFooter>{message.email}</CardFooter>
                </Card>
            ))}
        </div>


    )
}