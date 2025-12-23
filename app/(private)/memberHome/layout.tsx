import {getSession} from "@/session/actions";

export default async function RootLayout(
    {
        children,
        login,
        main,
        permissions
    }:
    Readonly<{
        children: React.ReactNode,
        login: React.ReactNode,
        main: React.ReactNode,
        permissions: React.ReactNode
    }>) {
    const session = await getSession();
    return (
        <div>
            {children}
            {
                !session.isLoggedIn ? login :
                    session.streamer ? main:
                        permissions
            }
        </div>
    );
}