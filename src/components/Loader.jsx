export default function Loader({ label = 'Loading playlist' }) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-line bg-panel/80 px-4 py-3 text-sm text-mist">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-focus border-t-transparent" />
      <span>{label}</span>
    </div>
  );
}
