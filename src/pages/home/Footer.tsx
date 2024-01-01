import { Github, Linkedin } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

function Footer() {
    const { t } = useTranslation()

    const footerLinks = [
        {
            label: t('home.footer.about'),
            href: '/'
        },
        {
            label: t('home.footer.contact'),
            href: '/'
        },
        {
            label: t('home.footer.privacy'),
            href: '/'
        },
        {
            label: t('home.footer.terms'),
            href: '/'
        },
    ]

    return (
        <footer id='footer' className="relative">

            <div className="max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
                <nav
                    className="-mx-5 -my-2 flex flex-wrap justify-center"
                    aria-label="Footer"
                >
                    {
                        footerLinks.map((link) => {
                            const { label, href } = link
                            return (
                                <div className="px-5 py-2">
                                    <Link to={href} className=" capitalize text-base text-gray-500 hover:text-gray-900 dark:hover:text-gray-100">

                                        {label}
                                    </Link>
                                </div>
                            )
                        })
                    }

                </nav>
                <div className="mt-8 flex justify-center gap-4">

                    <Link to="https://www.linkedin.com/in/takiddine-boufedeche-8a43b7106/" target="_blank" className="">
                        <span className="sr-only">Linkedin</span>
                            <Linkedin />
                    </Link>
                    <Link to="https://github.com/TA9IO" target="_blank" className="m-0">
                        <span className="sr-only">GitHub</span>
                            <Github />
                    </Link>
                    

                </div>
                <p className="mt-8 text-center text-base ">
                    {new Date().getFullYear()} {t('home.footer.rights')}
                </p>
            </div>
        </footer>
    )
}

export default Footer