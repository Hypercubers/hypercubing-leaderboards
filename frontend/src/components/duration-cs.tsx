import { getDurationParts } from "@/lib/utils"

interface props {
    cs: number,
    className?: string,
}

function DurationCS({ cs, className }: props) {
    const parts = getDurationParts(cs)
    
    if (parts.d > 0) {
        return (
            <span className={className}>
                {parts.d}<small>d</small> &nbsp;
                {parts.h.toString().padStart(2, '0')}<small>h</small> &nbsp;
                {parts.m.toString().padStart(2, '0')}<small>m</small> &nbsp;
                {parts.s.toString().padStart(2, '0')}.{parts.cs.toString().padStart(2, '0')}<small>s</small> 
            </span>
        )
    } else if (parts.h > 0) {
        return (
            <span className={className}>
                {parts.h}<small>h</small> &nbsp;
                {parts.m.toString().padStart(2, '0')}<small>m</small> &nbsp;
                {parts.s.toString().padStart(2, '0')}.{parts.cs.toString().padStart(2, '0')}<small>s</small> 
            </span>
        )
    } else if (parts.m > 0) {
        return (
            <span className={className}>
                {parts.m}<small>m</small> &nbsp;
                {parts.s.toString().padStart(2, '0')}.{parts.cs.toString().padStart(2, '0')}<small>s</small> 
            </span>
        )
    } else {
        return (
            <span className={className}>
                {parts.s.toString().padStart(2, '0')}.{parts.cs.toString().padStart(2, '0')}<small>s</small> 
            </span>
        )
    }
}

export default DurationCS