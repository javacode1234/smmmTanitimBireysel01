export default function MukellefDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Mükellef Dashboard</h1>
        <div className="text-sm text-gray-500">Hoş geldiniz! Genel durum ve son hareketler aşağıda.</div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border p-4 bg-background">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-500">Bekleyen İşler</div>
              <div className="text-2xl font-semibold">8</div>
            </div>
            <span className="inline-flex items-center justify-center rounded-md bg-blue-50 text-blue-600 p-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18"/></svg>
            </span>
          </div>
        </div>
        <div className="rounded-lg border p-4 bg-background">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-500">Gönderilecek Evrak</div>
              <div className="text-2xl font-semibold">12</div>
            </div>
            <span className="inline-flex items-center justify-center rounded-md bg-emerald-50 text-emerald-600 p-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4z"/></svg>
            </span>
          </div>
        </div>
        <div className="rounded-lg border p-4 bg-background">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-500">Son Duyurular</div>
              <div className="text-2xl font-semibold">3</div>
            </div>
            <span className="inline-flex items-center justify-center rounded-md bg-amber-50 text-amber-600 p-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2"/></svg>
            </span>
          </div>
        </div>
        <div className="rounded-lg border p-4 bg-background">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-500">Son Tarihler (Bu Ay)</div>
              <div className="text-2xl font-semibold">4</div>
            </div>
            <span className="inline-flex items-center justify-center rounded-md bg-purple-50 text-purple-600 p-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M7 4v4M17 4v4M5 8h14M6 20h12a2 2 0 002-2V8H4v10a2 2 0 002 2z"/></svg>
            </span>
          </div>
        </div>
      </div>

      {/* Recent Documents & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-lg border bg-background">
          <div className="border-b p-4">
            <div className="text-lg font-semibold">Son Evraklar</div>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="py-2 pr-3">Dosya</th>
                  <th className="py-2 pr-3">Durum</th>
                  <th className="py-2 pr-3">Tarih</th>
                </tr>
              </thead>
              <tbody className="align-top">
                {[
                  { name: "Beyanname_Ekim.pdf", status: "Kontrolde", date: "2025-10-20" },
                  { name: "Fatura_Listesi.xlsx", status: "Hazır", date: "2025-10-18" },
                  { name: "Kesinti_Bildirimi.docx", status: "Bekliyor", date: "2025-10-16" },
                ].map((row, i) => (
                  <tr key={i} className="border-t">
                    <td className="py-2 pr-3 font-medium">{row.name}</td>
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center rounded-md px-2 py-1 text-xs bg-gray-100 text-gray-700">{row.status}</span>
                    </td>
                    <td className="py-2 pr-3 text-gray-600">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border bg-background">
          <div className="border-b p-4">
            <div className="text-lg font-semibold">Duyurular</div>
          </div>
          <div className="p-4 space-y-3">
            {[
              { title: "Ekim Beyanname Son Tarih", content: "25 Ekim 23:59'a kadar iletiniz." },
              { title: "e-Defter Yükleme", content: "Yüklemeler bu hafta tamamlanacak." },
              { title: "Yeni Raporlama Şablonu", content: "PDF şablonları güncellendi." },
            ].map((d, i) => (
              <div key={i} className="border rounded-md p-3">
                <div className="font-medium">{d.title}</div>
                <div className="text-xs text-gray-600 mt-1">{d.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks */}
      <div className="rounded-lg border bg-background">
        <div className="border-b p-4">
          <div className="text-lg font-semibold">Görevler</div>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { title: "Ekim KDV Beyannamesi", due: "25 Eki", status: "Bekliyor" },
            { title: "Cari Mutabakat", due: "28 Eki", status: "Kontrolde" },
            { title: "Evrak Toplama", due: "30 Eki", status: "Hazır" },
          ].map((t, i) => (
            <div key={i} className="border rounded-md p-3">
              <div className="font-medium">{t.title}</div>
              <div className="text-xs text-gray-600 mt-1 flex items-center justify-between">
                <span>Son Tarih: {t.due}</span>
                <span className="inline-flex items-center rounded-md px-2 py-1 bg-gray-100 text-gray-700">{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}