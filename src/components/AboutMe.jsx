import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function AboutMe(){

    return(
        <div>
            <div className="text-center">
                <h1>About Me</h1>
                <hr className="mx-4"></hr>
            </div>

            <div className="flex flex-col items-center sm:flex-row sm:items-start p-4 sm:space-x-4 space-y-4"> 
                <img src="/about_image.jpg" className="bg-gray-100 md:w-100"/>
                <div className="text-[min(4vw,1em)]">
                    <h2>Who am I?</h2>
                    <hr></hr>
                    <p>I am 21 years old, from Southwest Michigan born and raised. I have recently moved to Grand Rapids in pursuit of education and to be closer to my
                        girlfriend and her family. I am planning on getting my bachlor's in Computer Science and not set on an exact path, but I know I love to code. 
                        If you want to know more, don't be shy, shoot me a message!!!
                    </p>
                    <br></br>
                    <h2>Plans For This Website</h2>
                    <hr></hr>
                    <p>Welcome to my website, I plan to make this website not only a portfolio to explore but a tool for me to use.
                        I have always wanted to make a dashboard or tool for personal use. I am not sure how to start so if you have a suggestion feel free to contact me. 
                    </p>
                </div>
            </div>

            <div className="text-center">
                <h1>Hobbies</h1>
                <hr className="mx-4"></hr>
            </div>

            <div className="flex flex-col justify-center space-y-7 sm:flex-row sm:justify-evenly m-4 sm:space-x-3">
                <Card className="hobby_card">
                    <CardHeader><h1>Gaming</h1></CardHeader>
                    <CardContent>
                        <p>spyro, township, and polytopia</p>
                    </CardContent>
                </Card>

                <Card className="hobby_card">
                    <CardHeader><h1>Cooking</h1></CardHeader>
                    <CardContent>
                        <p>Recent meals, want to make</p>
                    </CardContent>
                </Card>

                <Card className="hobby_card">
                    <CardHeader>
                       <h1>Chess</h1>
                    </CardHeader>
                    <CardContent>
                        <p>Casual player, love to play with friends and family</p>
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}