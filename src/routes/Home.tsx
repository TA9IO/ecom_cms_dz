import { useTranslation } from "react-i18next"

import CTA from "@/pages/home/CTA"
import Features from "@/pages/home/Features"
import Hero from "@/pages/home/Hero"
import Navbar from "@/pages/home/Navbar"
import Footer from "@/pages/home/Footer"



function Home() {
  const { t } = useTranslation()


  return (

    <>
      <Navbar />
      <Hero />
      <Features />
      <CTA/>
      <Footer/>
    </>
  )
}

export default Home




