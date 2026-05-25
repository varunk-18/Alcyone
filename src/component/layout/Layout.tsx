import React from 'react'
import { Header } from '../header';
import { Footer } from '../footer';

interface LayoutProps {
    children: React.ReactNode;
}
const Layout = ({ children }: LayoutProps) => {
    return (
        <div>
            <Header />
            {children}
            <Footer />
        </div>
    )
};
export default Layout