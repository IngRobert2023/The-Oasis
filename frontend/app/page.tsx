import Navbar from "@/components/layout/Navbar"
import Hero from "@/components/sections/Hero"
import Services from "@/components/sections/Services"
import Jarvis from "@/components/sections/Jarvis"
import Benefits from "@/components/sections/Benefits"
import Worlds from "@/components/sections/Worlds"
import Wallet from "@/components/sections/Wallet"
import Footer from "@/components/layout/Footer"
import Explore from "@/components/sections/Explore"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Explore />
      <Services />
      <Jarvis />
      <Benefits />
      <Worlds />
      <Wallet />
      <Footer />
    </>
  )
}