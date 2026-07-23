import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={
 metadataBase:new URL("https://dsp25scm14k.github.io/_dev_Apple_SrUIWebEngineer/"),
 title:"Dev Kumar — Senior UI / Web Engineer",
 description:"Real-time collaboration, GPU-accelerated visualization, accessible UI architecture, and mobile product craft.",
 openGraph:{title:"Dev Kumar — Senior UI / Web Engineer",description:"Interfaces with nothing accidental.",images:[{url:"og.png",width:1792,height:1024}]},
 twitter:{card:"summary_large_image",title:"Dev Kumar — Senior UI / Web Engineer",description:"Interfaces with nothing accidental.",images:["og.png"]},
 icons:{icon:"favicon.svg",shortcut:"favicon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
