// rfc คีย์ลัดเพื่อสร้างคอมโพเนนต์
import React from 'react'
import Link from 'next/link'

export default function NavBarMain() {
    return (
        <div className='flex justify-center gap-4 p-4 text-2xl font-bold bg-gray-400'>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contect">Contect</Link>
            <Link href="/product">Product</Link>
        </div>
    )
}
