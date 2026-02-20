import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black py-12 px-6">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Logo area */}
                <div className="flex flex-col items-start md:items-center gap-4">
                    <div className="flex items-center gap-3 text-white">
                        <div className="size-6 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined">church</span>
                        </div>
                        <span className="text-xs font-bold tracking-widest uppercase text-gray-400">
                            Divine Connection Praise Ministry
                        </span>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-4">
                        <Link href="#" className="text-gray-500 hover:text-white transition-colors" aria-label="Facebook">
                            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg>
                        </Link>
                        <Link href="#" className="text-gray-500 hover:text-white transition-colors" aria-label="Instagram">
                            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.409-.06 3.809-.06h.63zm1.683 1.838h-.63c-2.585 0-2.92.01-3.95.056-1.018.046-1.57.2-2.128.417-.577.225-1.085.59-1.592 1.097-.507.507-.872 1.015-1.097 1.592-.217.558-.37 1.11-.417 2.128-.046 1.03-.056 1.365-.056 3.95v.63c0 2.585.01 2.92.056 3.95.046 1.018.2 1.57.417 2.128.225.577.59 1.085 1.097 1.592.507.507 1.015.872 1.592 1.097.558.217 1.11.37 2.128.417 1.03.046 1.365.056 3.95.056h.63c2.585 0 2.92-.01 3.95-.056 1.018-.046 1.57-.2 2.128-.417.577-.225 1.085-.59 1.592-1.097.507-.507.872-1.015 1.097-1.592.217-.558.37-1.11.417-2.128.046-1.03.056-1.365.056-3.95v-.63c0-2.585-.01-2.92-.056-3.95-.046-1.018-.2-1.57-.417-2.128-.225-.577-.59-1.085-1.097-1.592-.507-.507-.872-1.015-1.592-1.097-.558-.217-1.11-.37-2.128-.417-1.03-.046-1.365-.056-3.95-.056zm-1.683 4.276a5.524 5.524 0 110 11.048 5.524 5.524 0 010-11.048zm0 1.838a3.686 3.686 0 100 7.372 3.686 3.686 0 000-7.372zm5.722-5.722a1.225 1.225 0 110 2.45 1.225 1.225 0 010-2.45z"></path></svg>
                        </Link>
                    </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center justify-center gap-6">
                    <Link href="/about" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">About Us</Link>
                    <Link href="/ministries" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Ministries</Link>
                    <Link href="/ministries#events" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Events</Link>
                    <Link href="/sermons" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Watch</Link>
                    <Link href="/contact" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Contact</Link>
                    <Link href="/giving" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">Give</Link>
                </div>

                <p className="text-xs text-gray-600">
                    © {new Date().getFullYear()} DCPM. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
