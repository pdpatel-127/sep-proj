function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-xl bg-brand/15" />
        <div className="absolute left-2 top-2 h-6 w-6 rounded-lg border-2 border-brand" />
        <div className="absolute bottom-2 right-2 h-3 w-3 rounded-full bg-accent" />
      </div>
      <div>
        <p className="text-lg font-extrabold tracking-tight text-slate-800">Refyn</p>
        <p className="text-xs text-slate-500">Healthcare Data Refinement</p>
      </div>
    </div>
  );
}

export default Logo;
