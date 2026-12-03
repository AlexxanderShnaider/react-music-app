import { AlertCircle, Info } from "lucide-react";

interface Props {
  message: string;
  onRetry?: () => void;
}

export default function StatusMessage({
  message,
  onRetry,
}: Props) {
  const Icon = onRetry ? AlertCircle : Info;

  return (
    <div
      role={onRetry ? "alert" : "status"}
      className="my-4 rounded-2xl border border-line bg-panel p-8 text-center"
    >
      <Icon
        size={28}
        className={
          onRetry
            ? "mx-auto mb-3 text-danger"
            : "mx-auto mb-3 text-muted"
        }
      />

      <p className="text-muted">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-accent px-5 py-2 text-white"
        >
          Try again
        </button>
      )}
    </div>
  );
}
