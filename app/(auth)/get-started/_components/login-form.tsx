import { FieldGroup } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import OAuthButtons from "./oauth-buttons";

const LoginForm = ({ className, ...props }: React.ComponentProps<"form">) => {
  return (
    <form className={cn("flex flex-col gap-4", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col space-y-1 text-center">
          <h1 className="font-bold text-2xl tracking-wide">
            Sign In or Join Now!
          </h1>
          <p className="text-base text-muted-foreground">
            login or create your Linky account.
          </p>
        </div>
        <OAuthButtons />
      </FieldGroup>
    </form>
  );
};
export default LoginForm;
