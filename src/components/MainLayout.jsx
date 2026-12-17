"use client"
import React from 'react'
import Header from './header/header'
import Footer from './footer'
import WhatsAppButton from './WhatsAppButton'
import { usePathname } from 'next/navigation'

const MainLayout = ({ children }) => {
    const pathname = usePathname()
    const isAdmin = pathname.startsWith("/admin") || ["/login", "/sign-up"].includes(pathname)

    return (
        <>
            {!isAdmin && <Header />}

            {children}
            {!isAdmin && <Footer />}
            {!isAdmin && <WhatsAppButton />}
        </>
    )
}

export default MainLayout