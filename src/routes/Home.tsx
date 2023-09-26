import LanguageToggle from "@/components/language-toggle"
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from "@/components/ui/button"
import { useTranslation } from "react-i18next"
import { useQuery } from "react-query"
import { Link } from "react-router-dom"
import axios from 'axios'
function Home() {
  const { t } = useTranslation()

  function render() {
    return axios.get('https://dummyjson.com/products')
  }
  const { isLoading, isFetching,data, error, isError } = useQuery(
  "home",
    render,
    {
      refetchInterval: 5000,
      
    }
  )
  console.log({isFetching, isLoading})

  if (isLoading) {
    return <h2>Lodaing...</h2>
  }
  if (isError) {
    return <h2>{JSON.stringify(error)}</h2>
  }
  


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
      {
        JSON.stringify(data)
      }
    </div>
  )
}

export default Home