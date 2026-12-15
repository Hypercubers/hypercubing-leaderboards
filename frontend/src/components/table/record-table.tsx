import { html_render_date, html_render_time, puz_name } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import ProgramIcon from "../icon/program-icon"
import { Link, useNavigate } from "react-router-dom"
import type { WorldRecord } from "@/lib/api/solves"
import EmptyData from "../empty-data"



interface solveData {
    params?: string,
    Records: WorldRecord[],
    isFmc: boolean,
}

function RecordTable({params, Records, isFmc}: solveData) {
    const navigate = useNavigate()
    if (Records.length == 0) {
        return (
            <EmptyData word="solves" />
        )
    }
    return (
        <Table className="table-fixed md:table-auto">
            <TableHeader>
                <TableRow>
                    <TableHead>Puzzle</TableHead>
                    <TableHead>Record Holder</TableHead>
                    <TableHead className="text-right">{isFmc ? "Move count" : "Time"}</TableHead>
                    <TableHead className="hidden md:table-cell text-center">Date</TableHead>
                    <TableHead className="hidden md:table-cell">Program</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {Records.map((rec) => (
                    <TableRow key={rec[1].id} className="*:p-2" onClick={() =>  navigate(`/solve?id=${rec[1].id}`)}>
                        <TableCell className="text-sidebar-primary hover:underline truncate">
                            <Link to={`/puzzle?id=${rec[1].puzzle.id}${params? "&" : ""}${params}`} onClick={(e) => e.stopPropagation()}>
                                {`${puz_name(rec[0])}`}
                            </Link>
                        </TableCell>

                        <TableCell className="text-sidebar-primary hover:underline truncate">
                            <Link to={`/solver?id=${rec[1].solver.id}`} onClick={(e) => e.stopPropagation()}>
                                {rec[1].solver.name}
                            </Link>
                        </TableCell>

                        <TableCell className="text-right">
                            {isFmc ?
                            rec[1].move_count && rec[1].move_count :
                            rec[1].speed_cs && html_render_time(rec[1].speed_cs)}
                        </TableCell>

                        <TableCell className="hidden md:table-cell text-center">{html_render_date(rec[1].solve_date)}</TableCell>

                        <TableCell className="hidden md:inline-flex items-center"><ProgramIcon abbr={rec[1].program.abbr}/>&nbsp;{rec[1].program.abbr}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>

    )
}

export default RecordTable
