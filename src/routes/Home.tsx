import LanguageToggle from "@/components/language-toggle"
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from "@/components/ui/button"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
// import axios from 'axios'
function Home() {
  const { t } = useTranslation()




  return (
    <div>
      <LanguageToggle className={""} />
      <ModeToggle />
      <div>{t('counter_one')}</div>
      <Button>
        <Link to={"dashboard"} >go now</Link>
      </Button>
      <Button className="mx-2 my-2" >
        <Link to={"auth/login"} >login</Link>
      </Button>
      <Button>
        <Link to={"auth/register"} >register</Link>
      </Button>

      
    </div>
  )
}

export default Home