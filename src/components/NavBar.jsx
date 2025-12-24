import {Link} from 'react-router'
import {Button} from './ui/button'
import { SunMoon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { UserAuth } from '../context/AuthContext.jsx';

function NavBar(){

  const { user } = UserAuth()

 return (
  <NavigationMenu className="fixed top-0 bg-black rounded-4xl">
    <NavigationMenuList className="flex font-semibold">


      <NavigationMenuItem>
        <Link to='/signin'>
          <Avatar className="h-8 w-8 ml-2">
            <AvatarImage src="/CTD.png"/>
            <AvatarFallback>CTD</AvatarFallback>
          </Avatar>
        </Link>
      </NavigationMenuItem>

      <NavigationMenuItem>
        <Link to='/'>Home</Link>
      </NavigationMenuItem>

      <NavigationMenuItem>
        <Link to='/aboutme'>About</Link>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <Link to='/projects'>Projects</Link>
      </NavigationMenuItem>

      {user && 
      <NavigationMenuItem>
        <Link to='/contactpage'>Messages</Link>
      </NavigationMenuItem>
      }
      

    </NavigationMenuList>
  </NavigationMenu>
 )
}

export default NavBar