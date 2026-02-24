import { Unplug } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <Unplug className="size-6 text-primary" />
      <span className="font-bold text-xl">Linky</span>
    </div>
  );
};

export default Logo;
