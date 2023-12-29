import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <header className="h-screen  pb-16 pt-28 text-center mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pt-16">

            <h1 className="mx-auto max-w-4xl font-display text-5xl font-medium tracking-tight sm:text-7xl">
                E-commerce{' '}
                <span className="relative whitespace-nowrap font-bold bg-gradient-to-r from-fuchsia-700 via-blue-500 to-green-400 text-transparent bg-clip-text animate-gradient">

                    made simple
                </span>{' '}
                for small businesses
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight ">
                Easy E-commerce: We put simplicity above complexity so you don't have to worry about your platform and instead focus on making sales

            </p>
            <div className="mt-10 flex justify-center gap-x-6">
                <Button>start for FREE 🚀</Button>
                <Button
                    variant="outline"
                    asChild
                >
                    <Link to='https://www.youtube.com/watch?v=dQw4w9WgXcQ' target='_blank'>
                        <span className="me-2" >🔴</span>
                        <span className="me-3">Watch video</span>
                    </Link>
                </Button>
            </div>

        </header>
    )
}

export default Hero