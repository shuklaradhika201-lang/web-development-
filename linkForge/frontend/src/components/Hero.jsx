

const Hero = () => {
    return (
        <section className="ml-16 space-y-3 space-x-3 mt-10" id="home">
            <h1 className="font-bold text-4xl text-[#17172E]">Shorten Your <span className="text-[#6C3BFF] px-2 py-4 gap-2 text-center">Links</span> Share with Ease.</h1>
            <p className="text-[#6B7280]">Transform long, complicated URLs into short, clean and shareable links with LinkForge</p>
            <h3 className="text-[#17172E]" >URL Input :</h3>
            <div className="flex items-center gap-3" id="shorten">
                <input className="bg-white border-[#D1D5DB] placeholder:text-[#9CA3AF] text-[#17172E] focus:border-[#6C3BFF] px-2 py-2 border-2 rounded-2xl " type="url" placeholder="Paste your long URL here..." />
                <button className="bg-[#6C3BFF] text-white , hover:bg-[#5525DB] border-2 rounded-2xl px-2 py-2 ">Shorten URL</button>
            </div>
            <h5 className="text-[#6B7280]">Free to use.....Fast....Simple...Secure</h5>
        </section>
    )
}

export default Hero