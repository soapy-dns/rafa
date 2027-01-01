export default function StandardLayout({ children }: { children: React.ReactNode }) {
  // export default function StandardLayout() {
  return <div className=" container mx-auto max-w-2xl p-4">{children}</div>

  //   return (
  //     <main className="flex-1 w-full">
  //       <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
  //         {/* Page heading */}
  //         <div className="mb-8">
  //           <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Page heading</h1>
  //           <p className="mt-2 text-gray-600">A short description of this page.</p>
  //         </div>

  //         {/* Content */}
  //         <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
  //           <section className="rounded-lg bg-white p-6 shadow-sm lg:col-span-2">{children}</section>

  //           {/* <aside className="rounded-lg bg-white p-6 shadow-sm">
  //               Sidebar
  //             </aside> */}
  //         </div>
  //       </div>
  //     </main>
  //   )
}
