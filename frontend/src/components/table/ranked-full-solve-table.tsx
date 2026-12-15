import { html_render_date } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import type { RankedFullSolve } from "@/lib/api/solves"
import { Link, useNavigate } from "react-router-dom"
import ProgramIcon from "../icon/program-icon"
import RankIcon from "../icon/rank-icon"
import EmptyData from "../empty-data"
import DurationCS from "../duration-cs"

interface solveData {
    RankedSolves: RankedFullSolve[],
    isFmc: boolean,
}

/**
 * Reusable table that renders RankedFullSolve arrays with complete formatting, icons, links, etc.
 * @returns
 */
function RankedFullSolveTable({RankedSolves, isFmc}: solveData) {
    const navigate = useNavigate()
    if (RankedSolves.length == 0) {
        return (
            <EmptyData word="solves" />
        )
    }
    return (
        <Table className="table-fixed md:table-auto">
            <TableHeader>
                <TableRow >
                    <TableHead className="md:text-right">Rank</TableHead>
                    <TableHead>Solver</TableHead>
                    <TableHead className="text-right">{isFmc ? "Move count" : "Time"}</TableHead>
                    <TableHead className="hidden md:table-cell text-center">Date</TableHead>
                    <TableHead className="hidden md:table-cell">Program</TableHead>
                </TableRow>
            </TableHeader>
            {RankedSolves &&
            <TableBody>
                {RankedSolves.map((s) => (
                    <TableRow key={s.solve.id} className="*:p-2 hover:cursor-pointer" onClick={() => navigate(`/solve?id=${s.solve.id}`)}>
                        <TableCell className="inline-flex items-center justify-end md:w-full">
                            <RankIcon rank={s.rank}/>
                            &nbsp;{s.rank}
                        </TableCell>
                        <TableCell className="link truncate">
                            <Link to={`/solver?id=${s.solve.solver.id}`} onClick={(e) => e.stopPropagation()}>
                                {s.solve.solver.name}
                            </Link>
                        </TableCell>
                        <TableCell className="text-right">
                            { isFmc ?
                            s.solve.move_count && s.solve.move_count :
                            s.solve.speed_cs && <DurationCS cs={s.solve.speed_cs} />}
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-center">{html_render_date(s.solve.solve_date)}</TableCell>
                        <TableCell className="hidden md:inline-flex items-center"><ProgramIcon abbr={s.solve.program.abbr}/>&nbsp;{s.solve.program.abbr}</TableCell>
                    </TableRow>
                ))
                }
            </TableBody>
        }
        </Table>
    )
}

export default RankedFullSolveTable
