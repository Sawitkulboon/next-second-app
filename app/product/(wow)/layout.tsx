export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <section>
            <h1 className="text-2xl font-bold text-yellow-500 text-center mt-5">
                SAU Product SALE
            </h1>
            {children}
            <h3 className="text-center mb-3 mt-3 ">
                🎞 สินค้าดีมีคุณภาพ 🛒
            </h3>
        </section>
    );
}