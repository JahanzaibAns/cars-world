import Footer from "../components/WebsiteFooter/WebsiteFooter";
import Header from "../components/WebsiteHeader/WebsiteHeader";
import Preloader from "../components/Preloader/Preloader";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
        <Preloader />
        <Header/>
        {children}
        <Footer/>
        </>
    );
}
