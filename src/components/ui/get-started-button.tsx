import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface GetStartedButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  text?: string;
}

export function GetStartedButton({ text = "Get Started", className, ...props }: GetStartedButtonProps) {
  return (
    <Button 
      className={`group relative overflow-hidden bg-[#111611] hover:bg-black text-white rounded-full shadow-lg ${className || ''}`} 
      size="lg" 
      {...props}
    >
      <span className="mr-8 font-bold transition-opacity duration-500 group-hover:opacity-0">
        {text}
      </span>
      <i className="absolute right-1 top-1 bottom-1 rounded-full z-10 grid w-10 place-items-center transition-all duration-500 bg-white/20 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95 text-white">
        <ChevronRight size={16} strokeWidth={3} aria-hidden="true" />
      </i>
    </Button>
  );
}
