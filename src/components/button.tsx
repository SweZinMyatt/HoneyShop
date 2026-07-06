import { Button } from "@/components/ui/button"
import type { ReactNode } from "react";
type buttonProps={
    label:string,
    className?:string,
    children?:ReactNode,
    
}
export function ButtonDefault({label,className,children}:buttonProps) {
  return <Button className={`text-white lg:w-[100px] md:w-[80px] w-[80px] lg:h-[50px] md:h-[25px] h-[20px] ${className}`}>{children}{label}</Button>
}
