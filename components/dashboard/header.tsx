import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Link from "next/link"

export default function DashboardHeader(){
    return(
        <header className="bg-neutral-900 shadow-2xl">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center h-16">
                    <div className="flex">
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger>Gym</NavigationMenuTrigger>
                                        <NavigationMenuContent>
                                            <NavigationMenuLink
                                             render={<Link href="/gym" />}
                                             className={navigationMenuTriggerStyle()}
                                            >
                                             Home
                                            </NavigationMenuLink>
                                        </NavigationMenuContent>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>
                </div>
            </div>
        </header>
    )
}