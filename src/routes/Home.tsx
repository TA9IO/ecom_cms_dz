import LanguageToggle from "@/components/language-toggle"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/components/ui/dialog"
import { Menu } from "lucide-react"
import { useRef } from "react"
import { useTranslation } from "react-i18next"
import { Link, NavLink } from "react-router-dom"
// import axios from 'axios'

const NavData = [
  {
    label: "Home"
  },
  {
    label: "About"
  },
  {
    label: "Services"
  },
  {
    label: "Contact"
  },


]

function Home() {
  const { t } = useTranslation()

  const bgRef = useRef()

  return (
    // <div
    //   ref={bgRef}
    //   // onMouseMove={(e) => {
    //   //   if (bgRef && bgRef.current) {
    //   //     const rotationX = (e.pageX / window.innerWidth) * 360; // Adjust as needed
    //   //     const rotationY = (e.pageY / window.innerHeight) * 360; // Adjust as needed
    //   //     const gradient = `linear-gradient(${90}deg, #12181f -12.52%, #252d81 ${rotationX* 0.4}%, #12181f 120.06%)`;

    //   //     bgRef.current.style.backgroundImage = gradient;
    //   //   }
    //   // }}
    //   className="min-h-[1460px] w-full overflow-hidden bg-[#222]  "
    //   style={{
    //     backgroundImage:
    //       "url(https://github.githubassets.com/assets/hero-bg-lg-03137f29be1d.webp)",
    //     backgroundPosition: "center",
    //     backgroundSize: "2400px auto",
    //   }}
    // >

    //   <div className="" >
    //     <LanguageToggle className={""} />
    //     <ModeToggle />
    //   </div>



    // </div>
    <>

      <nav className="">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Link to="https://flowbite.com/" target="_blank" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img
              className="h-8 w-auto"
              src='https://www.freepnglogos.com/uploads/comcast-png-logo/red-xfinity-png-logo-9.png'
              alt="LOGO"
            />
          </Link>
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <Button variant="premium" type="button" >
              Get started 🤑
            </Button>
            <button data-collapse-toggle="navbar-cta" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-cta" aria-expanded="false">
              <span className="sr-only">Open main menu</span>
              <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15" />
              </svg>
            </button>
          </div>
          <div className="items-center justify-between  w-full md:flex md:w-auto md:order-1" id="navbar-cta">
            <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-300 rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 bg-gray-50 dark:bg-gray-800 md:bg-transparent md:dark:bg-transparent dark:border-gray-700">
              <li>
                <NavLink to="#" className="block py-2 px-3 md:p-0 bg-blue-700 rounded md:bg-transparent">Homde</NavLink>
                {/* md:text-blue-700 md:dark:text-blue-500 */}
              </li>
              <li>
                <NavLink to="#" className="block py-2 px-3 md:p-0 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">About</NavLink>
              </li>
              <li>
                <NavLink to="#" className="block py-2 px-3 md:p-0 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Services</NavLink>
              </li>
              <li>
                <NavLink to="#" className="block py-2 px-3 md:p-0 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>


      {/* <header className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="relative z-50 flex justify-between">
            <div className="flex items-center md:gap-x-12">
              <Link to="#" aria-label="Home">
                <img
                  className="h-8 w-auto"
                  src='https://www.freepnglogos.com/uploads/comcast-png-logo/red-xfinity-png-logo-9.png'
                  alt="LOGO"
                />
              </Link>
              <div className="hidden md:flex md:gap-x-6">
                <NavLink to="#features">Features</NavLink>
                <NavLink to="#testimonials">Testimonials</NavLink>
                <NavLink to="#pricing">Pricing</NavLink>
              </div>
            </div>
            <div className="flex items-center gap-x-5 md:gap-x-8">
              <div className="hidden md:block">
                <NavLink to="/auth/login">Sign in</NavLink>
              </div>
              <Button>
                <span>
                  Get started <span className="hidden lg:inline">today</span>
                </span>
              </Button>
              MOOOOOBIIILEEE
              <div className="-mr-1 md:hidden">
                    <Menu />
                <Dialog >
                  <DialogTrigger asChild>

                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    
                  <div
                      className="absolute inset-x-0 top-full mt-4 flex origin-top flex-col rounded-2xl bg-white p-4 text-lg tracking-tight text-slate-900 shadow-xl ring-1 ring-slate-900/5"
                    >
                      <NavLink to="#features">Features</NavLink>
                      <NavLink to="#testimonials">Testimonials</NavLink>
                      <NavLink to="#pricing">Pricing</NavLink>
                      <hr className="m-2 border-slate-300/40" />
                      <NavLink to="/login">Sign in</NavLink>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </nav>
        </div>
      </header> */}
      <header className="pb-16 pt-20 text-center mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pt-16">

        <h1 className="mx-auto max-w-4xl font-display text-5xl font-medium tracking-tight sm:text-7xl">
          Accounting{' '}
          <span className="relative whitespace-nowrap font-bold bg-gradient-to-r from-fuchsia-700 via-blue-500 to-green-400 text-transparent bg-clip-text animate-gradient">

            made simple
          </span>{' '}
          for small businesses.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight ">
          Most bookkeeping software is accurate, but hard to use. We make the
          opposite trade-off, and hope you don’t get audited.
        </p>
        <div className="mt-10 flex justify-center gap-x-6">
          <Button>Get 6 months free</Button>
          <Button
            variant="outline"
          >
            {/* <Youtube
            className=" me-2  flex-none fill-red-600 "
            
          /> */}
            <span className="me-2" >🔴</span>
            <span className="me-3">Watch video</span>
          </Button>
        </div>

      </header>
      <div className="fixed bottom-0 left-0" >
        <ModeToggle />
        <LanguageToggle className={""} />
      </div>
    </>
  )
}

export default Home




