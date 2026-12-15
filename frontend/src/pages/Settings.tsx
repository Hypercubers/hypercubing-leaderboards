import Header from "@/components/header"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { useAuth } from "@/lib/auth-context"
import { updateName } from "@/lib/api/users"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Separator } from "@/components/ui/separator"



function Settings() {
    const { user, signOutEverywhere, refreshUser } = useAuth()
    const [newName, setNewName] = useState('')
    const navigate = useNavigate()

    async function handleSignOut() {
        const redirect = await signOutEverywhere()
        navigate(redirect, {replace: true})
    }

    async function handleNameChange(event: React.SubmitEvent) {
        event.preventDefault()
        const redirect = await updateName(user?.id, newName)
        refreshUser()
        setNewName('')
        navigate(redirect ?? "/settings")
    }


    return (
        <>
            <Header PageTitle="Settings" hideSubmit/>
            <title>{`Settings - Hypercubing Leaderboards`}</title>

            <h3>Display Name</h3>

            <form className="flex gap-2 w-full md:w-1/2" onSubmit={handleNameChange}>
                <Input
                    type="text"
                    placeholder={user?.name || "John Hypercubing"}
                    value={newName}
                    onChange={(event) => setNewName(event.target.value)}
                />
                <Button type="submit" disabled={!newName}>Update</Button>
            </form>

            <Separator className="my-4"/>

            <h3>Authentication</h3>

            {user?.email &&
            <>
                <p>Email:</p>
                <Item variant="muted">
                    <ItemContent>
                        <ItemTitle>
                            {user?.email}
                        </ItemTitle>
                            
                    </ItemContent>
                </Item>
                <p>Contact <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a> to change your email.</p>
            </>
            }

            {user?.discord_id &&
            <>
                <p>Discord:</p>
                <Item variant="muted">
                    <ItemMedia>
                        <Avatar size="lg">
                            <AvatarImage src={user?.discord_avatar_url} />
                            <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </ItemMedia>
                    <ItemContent>
                        <ItemTitle>{user?.discord_nickname ?? user.discord_username}</ItemTitle>
                        <ItemDescription>{user?.discord_username}</ItemDescription>
                    </ItemContent>
                </Item>
                <p>Contact <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a> to change your Discord account.</p>
            </>
            }

            <Separator className="my-4"/>

            <h3>Security</h3>

            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button>Sign out everywhere</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>This action will log you out across all tabs, browsers, and devices.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction variant="destructive" onClick={() => void handleSignOut()}>Sign out</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            
        </>
    )
}

export default Settings
