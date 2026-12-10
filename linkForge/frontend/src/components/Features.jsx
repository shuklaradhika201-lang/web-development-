
const Features = () => {
  return (
    <section className="ml-16 space-x-3 space-y-3 mt-10" id="features">
      <h4 className="text-[#17172E] text-3xl">Everything You Need to <span className="text-[#6C3BFF]">manage</span> Your Links</h4>
      <p className="text-[#6B7280] text-2xl">Powerful yet simple tools to make your link management easier.</p>
      <div className="grid grid-cols-3 gap-6">
        <div className="p-6 min-h-48 bg-[#F3EFFF] rounded-xl border-[#E5E7EB] flex flex-col justify-center items-center text-center">
          <h3 className="text-[#6C3BFF] mb-6 text-2xl font-bold">⚡ Quick URL Shortening</h3>
          <p>Convert long URLs into short, clean and shareable links instantly.</p>
        </div>
        <div className="p-6 min-h-48 bg-[#F3EFFF] rounded-xl border-[#E5E7EB] flex flex-col justify-center items-center text-center">
          <h3 className="text-[#6C3BFF mb-6 text-2xl font-bold]">🔐 Secure Authentication</h3>
          <p>Create an account and securely access your personal dashboard.</p>
        </div>
        <div className="p-6 min-h-48 bg-[#F3EFFF] rounded-xl border-[#E5E7EB] flex flex-col justify-center items-center text-center">
          <h3 className="text-[#6C3BFF] mb-6 text-2xl font-bold" > 📊 Click Analytics</h3>
          <p>Track the number of clicks your shortened links receive.</p>
        </div>
        <div className="p-6 min-h-48 bg-[#F3EFFF] rounded-xl border-[#E5E7EB] flex flex-col justify-center items-center text-center">
          <h3 className="text-[#6C3BFF] mb-6 text-2xl font-bold" > 🔗 Custom Aliases</h3>
          <p>Create personalized short URLs using your preferred names.</p>
        </div>
        <div className="p-6 min-h-48 bg-[#F3EFFF] rounded-xl border-[#E5E7EB] flex flex-col justify-center items-center text-center">
          <h3 className="text-[#6C3BFF] mb-6 text-2xl font-bold" >
            📁 Link Management
          </h3>
          <p>
            View, manage and delete all your shortened links from one place.
          </p>
        </div>
        <div className="p-6 min-h-48 bg-[#F3EFFF] rounded-xl border-[#E5E7EB] flex flex-col justify-center items-center text-center">
          <h3 className="text-[#6C3BFF] mb-6 text-2xl font-bold" >📱 Easy Accessibility</h3>
          <p>Access LinkForge through a clean, responsive and user-friendly interface.</p>
        </div>
      </div>
    </section>
  )
}

export default Features