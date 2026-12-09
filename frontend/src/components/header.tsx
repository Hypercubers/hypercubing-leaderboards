import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import User from "@/components/user"
import { BookOpen, CirclePlus, CircleQuestionMark, ListOrdered, Podium } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import Discord from "./icon/discord"
import { Separator } from "./ui/separator"

interface props {
    PageTitle?: string
    excludeBreadcrumbs?: boolean
    hideSubmit?: boolean
}

function Header({PageTitle, hideSubmit}: props) {
    const navigate = useNavigate()
    return (
        <>
            <header className="flex flex-col md:mb-10">
                <a className="text-sidebar-primary hover:underline text-2xl md:text-4xl text-center md:text-left mt-5 mb-5" href="/">Hypercubing Leaderboards</a>
                <NavigationMenu>
                    <NavigationMenuList className="flex-wrap">
                        <NavigationMenuItem>
                        <a href="https://hypercubing.xyz/"><Button><BookOpen className="md:block hidden"/> Wiki</Button></a>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                        <a href="https://hypercubing.xyz/faq/"><Button><CircleQuestionMark className="md:block hidden"/> FAQ</Button></a>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                        <Button onClick={() => navigate("/")}><Podium className="md:block hidden"/> Leaderboards</Button>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                        <a href="https://hypercubing.xyz/discord/"><Button><Discord className="text-white md:block hidden"/> Discord</Button></a>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                        <User />
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
                <Separator className="my-4"/>
            </header>
            {PageTitle && (
                <div className="flex flex-col md:flex-row">
                    <h1 className="text-4xl md:text-left text-center">{PageTitle}</h1>
                    {!hideSubmit && (
                        <div className="md:ml-auto flex items-center justify-center gap-3 p-2">
                            <Link to="https://hypercubing.xyz/leaderboard-rules/" >
                                <Button variant="secondary"><ListOrdered/> Rules</Button>
                            </Link>
                            <Link to="/submit-solve" >
                                <Button><CirclePlus/> Submit Solve</Button>
                            </Link>
                        </div>
                        
                    )}
                </div>
            )}
        </>
    )
}

export default Header
