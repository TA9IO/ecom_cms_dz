import { Button } from '@/components/ui/button'

function Hero() {
    return (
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
    )
}

export default Hero