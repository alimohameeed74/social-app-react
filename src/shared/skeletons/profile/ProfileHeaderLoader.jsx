export default function ProfileHeaderLoader() {
  return (
    <section className="overflow-hidden mb-3 rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,.06)] sm:rounded-[28px] animate-pulse">
      <div className="relative h-44 bg-slate-200 sm:h-52 lg:h-60">
        <div className="absolute inset-0 bg-slate-300/30"></div>
      </div>

      <div className="relative -mt-12 px-3 pb-5 sm:-mt-16 sm:px-8 sm:pb-6">
        <div className="rounded-3xl border border-white/60 bg-white/92 p-5 backdrop-blur-xl sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <div className="flex items-start gap-4">
                <div className="h-24 w-24 shrink-0 rounded-full border-4 border-white bg-slate-300 shadow-md ring-2 ring-[#dbeafe]"></div>

                <div className="min-w-0 flex-1 space-y-3 pb-1 pt-2">
                  <div className="h-7 w-40 rounded-lg bg-slate-200 sm:w-56 md:h-9"></div>
                  <div className="h-5 w-32 rounded-lg bg-slate-200 sm:w-40"></div>
                </div>
              </div>
            </div>
            <div className="h-10 w-full rounded-lg bg-slate-200 sm:w-32 lg:w-36"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
