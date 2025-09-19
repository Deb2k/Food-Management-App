import { ReactNode } from "react";
import Dashboardlayout from "./_components/dashboard-layout";

type LayoutProps ={
    children: ReactNode
}

const Layout = ({children}:LayoutProps)=>{
    return <Dashboardlayout>{children}</Dashboardlayout>
}

export default Layout