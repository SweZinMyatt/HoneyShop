import { Button } from "@/components/ui/button"
import type { ReactNode } from "react";
type buttonProps={
    label:string,
    className?:string,
    children?:ReactNode,
    
}
export function ButtonDefault({label,className,children}:buttonProps) {
  return <Button className={`text-white w-[140px] h-[60px] ${className}`}>{children}{label}</Button>
}
