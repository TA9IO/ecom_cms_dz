
import LanguageToggle from "@/components/language-toggle"
import { ModeToggle } from "@/components/mode-toggle"
import { useTheme } from "@/components/theme-provider"
import CTA from "@/pages/home/CTA"
import Features from "@/pages/home/Features"
import Footer from "@/pages/home/Footer"
import Hero from "@/pages/home/Hero"
import Navbar from "@/pages/home/Navbar"



function Home() {



  const { theme } = useTheme()

  return (

    <div className="relative overflow-hidden" >
      {
        theme === "dark" && <div className="-z-50 max-w-[1600px] w-full rounded-full h-[366px] bg-gradient-to-b from-transparent from-0% via-90% to-100% via-indigo-700 to-transparent absolute bg-opacity-30 left-1/2 -translate-x-1/2 top-[-300px] blur-[100px]"></div>
      }
      {/* <div className="bg-[#fbe2e3] absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
      <div className="bg-[#dbd7fb] absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div> */}

      <svg
        viewBox="0 0 1024 1024"
        className="absolute left-1/2 top-[50vh] -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
        aria-hidden="true"
      >
        <circle
          cx={512}
          cy={512}
          r={512}
          fill="url(#827591b1-ce8c-4110-b064-7cb85a0b1217)"
          fillOpacity="0.5"
        />
        <defs>
          <radialGradient id="827591b1-ce8c-4110-b064-7cb85a0b1217">
            <stop stopColor="#7775D6" />
            <stop offset={1} stopColor="#E935C1" />
          </radialGradient>
        </defs>
      </svg>
      <div className="fixed bottom-0 left-0 z-50" >
        <ModeToggle />
        <LanguageToggle className={""} />
      </div>
      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  )
}

export default Home




