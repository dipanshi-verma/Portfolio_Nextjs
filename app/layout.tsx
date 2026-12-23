import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {metadataBase:new URL('https://portfolio-beryl-nine-92.vercel.app'),title:{default:'Dipanshi Verma — Web & eCommerce Developer',template:'%s | Dipanshi Verma'},description:'Custom websites, Shopify development, booking workflows and Klaviyo automation by Dipanshi Verma.',openGraph:{type:'website',title:'Dipanshi Verma — Web & eCommerce Developer',description:'Business-focused websites, commerce and automation.'}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
