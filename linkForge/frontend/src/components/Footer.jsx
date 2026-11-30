const Footer = () => {
    return (
        <section className='bg-[#17172E] text-white px-12 py-10 mt-15'>
            <div className='grid grid-cols-3 gap-8 p-8'>
                <div className='flex flex-col gap-3'>
                    <h1 className='text-white font-bold text-3xl'>LinkForge</h1>
                    <p className='text-[#D1D5DB]'>Shorten smarter. Share faster. Manage better.</p>
                </div>

                <div className='flex flex-col gap-3'>
                    <h3 className='text-lg font-semibold text-white'>Quick Links</h3>
                    <a href="" className='text-[#D1D5DB] hover:text-[#6C3BFF] transition-colors'>Home</a>
                    <a href="" className='text-[#D1D5DB] hover:text-[#6C3BFF] transition-colors'>Shorten URL</a>
                    <a href="" className='text-[#D1D5DB] hover:text-[#6C3BFF] transition-colors'>Features</a>
                    <a href="" className='text-[#D1D5DB] hover:text-[#6C3BFF] transition-colors'>About Us</a>
                </div>

                <div className='flex flex-col gap-3'>
                    <h3 className='text-lg font-semibold text-white'>Account</h3>
                    <a href="" className='text-[#D1D5DB] hover:text-[#6C3BFF] transition-colors'>Login</a>
                    <a href="" className='text-[#D1D5DB] hover:text-[#6C3BFF] transition-colors'>Sign Up</a>
                    <a href="" className='text-[#D1D5DB] hover:text-[#6C3BFF] transition-colors'>Dashboard</a>
                </div>
            </div>

            <div className="border-t border-[#374151] mt-8 pt-6 text-center">
                <p className="text-[#9CA3AF] text-sm">
                    © 2026 LinkForge. All rights reserved.
                </p>
            </div>
        </section>
    )
}

export default Footer