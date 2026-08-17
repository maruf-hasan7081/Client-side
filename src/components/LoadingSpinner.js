export default function LoadingSpinner({ label="Loading..." }) {
  return <div className="flex min-h-48 flex-col items-center justify-center gap-3" role="status">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
    <p className="text-sm text-muted">{label}</p>
  </div>;
}
