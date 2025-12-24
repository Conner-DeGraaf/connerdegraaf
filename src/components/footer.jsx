import { Button } from "./ui/button";
import { Link } from "react-router";
import { Popover, PopoverTrigger, PopoverContent, PopoverAnchor } from '@/components/ui/popover'
import { GitBranchIcon, MessageSquareDotIcon } from "lucide-react";
import Contact from "./contact";


export default function Foot(){
    return(
        <footer className="bg-gray-950 rounded-t-3xl border-t w-screen px-10 pb-15 pt-10 mt-auto">
            <div className="flex justify-evenly h-8 w-full">
                <Button variant="secondary" size="icon"><Link to="https://github.com/Conner-DeGraaf"><GitBranchIcon/></Link></Button>
                <h2>Take a look, or Contact</h2>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="secondary" size="icon"><MessageSquareDotIcon/></Button>
                    </PopoverTrigger>

                    <PopoverContent className="w-100 border-0">
                        <Contact/>
                    </PopoverContent>
                    
                </Popover>
                
            </div>
        </footer>



    )
}