import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  searchSchema,
  type SearchValues,
} from "../schemas/searchSchema";

interface Props {
  initialValue: string;
  onSearch: (term: string) => void;
}

export default function SearchForm({
  initialValue,
  onSearch,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      term: initialValue,
    },
  });

  return (
    <form
      onSubmit={handleSubmit(values => onSearch(values.term))}
      className="mb-6"
    >
      <label htmlFor="music-search" className="mb-2 block font-medium">
        Search tracks or artists
      </label>

      <div className="flex gap-3">
        <input
          id="music-search"
          {...register("term")}
          placeholder="Search music"
          aria-invalid={Boolean(errors.term)}
          className="min-w-0 flex-1 rounded border border-slate-300 p-3"
        />

        <button
          type="submit"
          className="rounded bg-slate-900 px-5 text-white"
        >
          Search
        </button>
      </div>

      {errors.term && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {errors.term.message}
        </p>
      )}
    </form>
  );
}
