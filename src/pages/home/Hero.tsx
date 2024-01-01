import { Button } from '@/components/ui/button'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

function Hero() {
    const { t } = useTranslation()
    return (
        <header id='home' className="h-screen  pb-16 pt-28 text-center mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pt-16">

            <h1 className="sm:leading-[5rem] mx-auto max-w-4xl font-display text-5xl font-medium tracking-tight sm:text-7xl">
                {t('home.hero.slogan.p1')}{' '}
                <span className="relative whitespace-nowrap font-bold bg-gradient-to-r from-teal-700 via-yellow-500 to-green-400 text-transparent bg-clip-text animate-gradient">

                    {t('home.hero.slogan.p2')}{' '}
                </span>{' '}
                {t('home.hero.slogan.p3')}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight ">
                {t('home.hero.description')}

            </p>
            <div className="mt-10 flex justify-center gap-x-6">
                <Button asChild >
                    <Link to={'/auth/register'} >
                        {t('home.hero.buttons.action')} 🚀
                    </Link>
                </Button>
                <Button
                    variant="outline"
                    asChild
                >
                    <Link to='https://www.youtube.com/watch?v=dQw4w9WgXcQ' target='_blank'>
                        <span className="me-1 ">
                            {t('home.hero.buttons.video')}</span>
                        <span className="" >🔴</span>
                    </Link>
                </Button>
            </div>

        </header>
    )
}

export default Hero