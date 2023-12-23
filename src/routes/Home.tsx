import LanguageToggle from "@/components/language-toggle"
import { ModeToggle } from '@/components/mode-toggle'
import { useRef } from "react"
import { useTranslation } from "react-i18next"

// import axios from 'axios'
function Home() {
  const { t } = useTranslation()

  const bgRef = useRef()


  return (
    <div
    ref={bgRef}
    // onMouseMove={(e) => {
    //   if (bgRef && bgRef.current) {
    //     (bgRef.current as HTMLElement).style.backgroundPositionX = -e.pageX * 0.4 + "px";
    //     (bgRef.current as HTMLElement).style.backgroundPositionY = -e.pageY * 0.4 + "px";
    //     console.log(e.pageX);
    //   }
    // }}
      className="min-h-screen overflow-hidden bg-[#222]  "
      style={{
        backgroundImage: "radial-gradient(circle at 52.1% -29.6%, rgb(144, 17, 105) 0%, #222 100.2%)",
        // backgroundSize: "40px 40px",
        
      }}
    >
      <div className="fixed" >
        <LanguageToggle className={""} />
        <ModeToggle />
      </div>
    </div>
  )
}

export default Home