import { html_render_date } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import type { FullSolve } from "@/lib/api/solves"
import { Link, useNavigate } from "react-router-dom"
import ProgramIcon from "../icon/program-icon"
import EmptyData from "../empty-data"
import DurationCS from "../duration-cs"

interface solveData {
    FullSolves: FullSolve[],
    isFmc: boolean,
}

/**
 * Reusable table that renders FullSolve arrays with complete formatting, icons, links, etc.
 * @returns
 */
function FullSolveTable({FullSolves, isFmc}: solveData) {
    const navigate = useNavigate()
    if (FullSolves.length == 0) {
        return (
            <EmptyData word="solves" />
        )
    }
    return (
        <Table className="table-fixed md:table-auto">
            <TableHeader>
                <TableRow >
                    <TableHead>Record Holder</TableHead>
                    <TableHead className="text-right">{isFmc ? "Move count" : "Time"}</TableHead>
                    <TableHead className="text-center">Date</TableHead>
                    <TableHead className="hidden md:table-cell">Program</TableHead>
                </TableRow>
            </TableHeader>
            {FullSolves &&
            <TableBody>
                {FullSolves.map((s) => (
                    <TableRow key={s.id} className="*:p-2 hover:cursor-pointer" onClick={() => navigate(`/solve?id=${s.id}`)}>
                        <TableCell className="link truncate" onClick={(e) => e.stopPropagation()}>
                            <Link to={`/solver?id=${s.solver.id}`} onClick={(e) => e.stopPropagation()}>
                                {s.solver.name}
                            </Link>
                        </TableCell>
                        <TableCell className="text-right">
                            { isFmc ?
                            s.move_count && s.move_count :
                            s.speed_cs && <DurationCS cs={s.speed_cs} />}
                        </TableCell>
                        <TableCell className="text-center">{html_render_date(s.solve_date)}</TableCell>
                        <TableCell className="hidden md:inline-flex items-center"><ProgramIcon abbr={s.program.abbr}/>&nbsp;{s.program.abbr}</TableCell>
                    </TableRow>
                ))
            }
            </TableBody>
        }
        </Table>
    )
}

export default FullSolveTable
