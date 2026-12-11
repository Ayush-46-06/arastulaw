export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
      <div className="h-8 w-8 rounded-full border-2 border-[#E2E8F0] border-t-[#1B2B48] animate-spin" />
      {label ? <p className="text-sm text-[#5A6577]">{label}</p> : null}
    </div>
  );
}
