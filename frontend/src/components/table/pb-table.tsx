import { html_render_date } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import type { PB } from "@/lib/api/solves"
import { Link, useNavigate } from "react-router-dom"
import ProgramIcon from "../icon/program-icon"
import RankIcon from "../icon/rank-icon"
import EmptyData from "../empty-data"
import DurationCS from "../duration-cs"

interface solveData {
    PBs: PB[],
    isFmc: boolean,
}

/**
 * Reusable table that renders PB arrays with complete formatting, icons, links, etc.
 * @returns
 */
function PbTable({PBs, isFmc}: solveData) {
    const navigate = useNavigate()
    if (PBs.length == 0) {
        return (
            <EmptyData word="solves" />
        )
    }
    return (
        <Table className="table-fixed md:table-auto">
            <TableHeader>
                <TableRow>
                    <TableHead>Puzzle</TableHead>
                    <TableHead className="text-right">Rank</TableHead>
                    <TableHead className="text-right">{isFmc ? "Move count" : "Time"}</TableHead>
                    <TableHead className="hidden md:table-cell text-center">Date</TableHead>
                    <TableHead className="hidden md:table-cell">Program</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {PBs.map((solve) => (
                    <TableRow key={solve[1].solve.id} className="*:p-2 hover:cursor-pointer" onClick={() => navigate(`/solve?id=${solve[1].solve.id}`)}>
                        <TableCell className="link truncate">
                            <Link to={`/puzzle?id=${solve[1].solve.puzzle.id}`} onClick={(e) => e.stopPropagation()}>
                                {solve[1].solve.puzzle.name}
                            </Link>
                        </TableCell>
                        <TableCell className="inline-flex items-center justify-end w-full">
                            <RankIcon rank={solve[1].rank}/>
                            &nbsp;{solve[1].rank}
                        </TableCell>
                        <TableCell className="text-right">
                            { isFmc ?
                            solve[1].solve.move_count :
                            solve[1].solve.speed_cs && <DurationCS cs={solve[1].solve.speed_cs} />}
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-center">{html_render_date(solve[1].solve.solve_date)}</TableCell>
                        <TableCell className="hidden md:inline-flex items-center"><ProgramIcon abbr={solve[1].solve.program.abbr}/>&nbsp;{solve[1].solve.program.abbr}</TableCell>
                    </TableRow>
                ))
            }
            </TableBody>
        </Table>
    )
}

export default PbTable
