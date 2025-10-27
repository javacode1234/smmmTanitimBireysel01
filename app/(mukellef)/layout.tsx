export default function MukellefLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b p-4">
        <h2 className="text-lg font-semibold">Mükellef Paneli</h2>
      </header>
      <main className="p-6">{children}</main>
    </div>
  )
}