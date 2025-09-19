"use client"

import {ThemeProvider as NextthemeProvider} from "next-themes"
import { ReactNode } from "react"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import { Toaster } from "sonner"
import { AlertDialogProvider } from "./ui/alert-dialog-provider"

type ProvidersProps ={
    children:ReactNode
}

const queryClient = new QueryClient()

const Providers = ({children}:ProvidersProps)=>{
return(
<QueryClientProvider client={queryClient}>
     <NextthemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
        <Toaster/>
        <AlertDialogProvider/>
        {children}
    </NextthemeProvider>
</QueryClientProvider>
)
}

export default Providers