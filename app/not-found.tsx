// app/not-found.js
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <>            
            <div className="text-center space-y-8 mt-70">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-20">
                    （404）您已迷失在星海
                </h1>
                <Link href="/">
                    <Button className='cursor-pointer'>立即返航</Button>
                </Link>
            </div>
        </>
    );
};

export default NotFound;