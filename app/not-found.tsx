import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
    return (
        <div className='flex flex-col items-center justify-center min-h-[70vh] text-center px-4'>
            <h2 className='text-6xl font-black text-white mb-4'>404</h2>
            <p className='text-xl text-muted-foreground mb-8'>Where are we? This page doesn&apos;t exist.</p>
            <Button asChild className="bg-white text-black hover:bg-gray-200">
                <Link href="/">Return Home</Link>
            </Button>
        </div>
    )
}
