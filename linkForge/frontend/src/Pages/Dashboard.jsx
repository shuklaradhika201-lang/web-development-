import { Link } from "react-router-dom";

const Dashboard = () => {
    return (
        <section className="flex flex-row min-h-screen">
            <aside className="relative overflow-hidden bg-linear-to-b from-[#201B43] to-[#17172E] text-white w-64 min-h-screen p-6">

                <h1 className="px-4 py-4 text-2xl font-bold">
                    LinkForge
                </h1>

                <div className="flex flex-col px-3 py-3 gap-4 relative z-10">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/mylink">My Links</Link>
                    <Link to="/analytics">Analytics</Link>
                    <Link to="/settings">Settings</Link>
                </div>

                {/* Decorative purple curve */}
                <div className="absolute  -bottom-13.75 -left-15 w-87.5 h-42.5 rounded-[50%] bg-[#39218F] rotate-[-8deg]"></div>

                <div className="absolute -bottom-21.25 -left-20 w-92.5 h-42.5 rounded-[50%] bg-[#5130B8] opacity-80 rotate-[-8deg]"></div>

            </aside>
            <main className="flex-1">
                <header>
                    <h1>Welcome to LinkForge!</h1>
                    <p>Manage and track all your shortend links in one place. </p>
                </header>
                <section>
                    <div>
                        <img src="" alt="" />
                    </div>
                    <div>
                        <h3>Shorten a New Link</h3>
                        <div>
                            <input type="url" placeholder="Paste your long URL here.." />
                            <button>Shorten URL</button>
                        </div>
                    </div>
                </section>
                <section>
                    <div>
                        total links
                    </div>
                    <div>
                        total click
                    </div>
                    <div>
                        active links
                    </div>
                </section>
                <section>
                    <div>
                        <h3>My Links</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>Original URL</th>
                                    <th>Short URL</th>
                                    <th>Clicks</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {/* Dynamic URL rows will be added here later */}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </section>
    )
}

export default Dashboard