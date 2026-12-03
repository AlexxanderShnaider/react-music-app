interface Props {
  message: string;
  onRetry?: () => void;
}

export default function StatusMessage({
  message,
  onRetry,
}: Props) {
  return (
    <div
      role={onRetry ? "alert" : "status"}
      className="my-4 rounded border border-slate-300 p-5"
    >
      <p>{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded bg-slate-900 px-4 py-2 text-white"
        >
          Try again
        </button>
      )}
    </div>
  );
}
