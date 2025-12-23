import Navbar from "@/app/components/Navbar";

export default function RootLayout(
    {children}:Readonly<{ children: React.ReactNode}>) {
    return (
        <div lang="en">
            <Navbar />
            {children}
        </div>
);
}
