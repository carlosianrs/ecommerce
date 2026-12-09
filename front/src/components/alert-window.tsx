import { AlertCircle, Check, CircleX, Info, X } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { AlertDialogProps } from "radix-ui/alert-dialog"

type AlertWindowProps = {
  type?: "info" | "warning" | "error",
  title: string;
  description: string;
  action?: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
} & AlertDialogProps

export function AlertWindow({ type, title, description, action, ...props }: AlertWindowProps) {
  return (
    <AlertDialog {...props}>
      <AlertDialogContent autoFocus={props.open}>
        <AlertDialogHeader>
          <div className="flex flex-row gap-3 items-center">
            {type === "info" && (<Info className="w-16 h-16 text-store" />)}
            {type === "error" && (<CircleX className="w-24 h-24 text-store" />)}
            {type === "warning" && (<AlertCircle className="w-24 h-24 text-store" />)}
            <div>
              <AlertDialogTitle>{title}</AlertDialogTitle>
              <AlertDialogDescription>{description}</AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel><X className="w-5 h-5" />{" "}Não</AlertDialogCancel>
          <AlertDialogAction onClick={action}><Check className="w-5 h-5" />{" "}Sim</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
