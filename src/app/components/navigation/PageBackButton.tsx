import { ChevronLeft } from "lucide-react";
import { useBackNavigation } from "../../hooks/useBackNavigation";
import { cn } from "../ui/utils";

type PageBackButtonProps = {
  fallbackTo?: string;
  className?: string;
  ariaLabel?: string;
};

export function PageBackButton({
  fallbackTo,
  className,
  ariaLabel = "返回上一页",
}: PageBackButtonProps) {
  const { goBack } = useBackNavigation(fallbackTo);

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#1F2523] transition active:bg-[#F0F2F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6F5E]/30",
        className,
      )}
    >
      <ChevronLeft size={24} />
    </button>
  );
}
