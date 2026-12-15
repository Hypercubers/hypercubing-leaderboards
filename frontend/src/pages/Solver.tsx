import CategoryQuerySelector from "@/components/category-query-selector";
import ErrorData from "@/components/error-data";
import Header from "@/components/header";
import Loading from "@/components/loading";
import PbTable from "@/components/table/pb-table";
import { useAuth } from "@/lib/auth-context";
import { getUser } from "@/lib/api/users";
import { getGroupedUserPbs } from "@/lib/api/solves";
import { url_params_to_category_query } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Error from "./Error";
import { Card, CardContent } from "@/components/ui/card";
function Solver() {

    const [searchParams] = useSearchParams()
    const id = Number(searchParams.get("id"))

    const { user } = useAuth()

    const categoryQuery = useMemo(
        () => url_params_to_category_query(searchParams),
        [searchParams]
    )

    const solverQuery = useQuery({
        queryKey: ["solver", id],
        queryFn: () => getUser(id),
        enabled: !!id,
    })

    const solverPbsQuery = useQuery({
        queryKey: ["solver-pbs", id, categoryQuery],
        queryFn: () => getGroupedUserPbs(id, categoryQuery),
        enabled: !!id,
    })

    const isFmc = searchParams.get("event") === "fmc" || searchParams.get("event") === "fmcca"

    if (!id) {
        return <Error code="404" msg="Not Found. No solver ID provided."/>
    }

    return (

        solverQuery.isPending? (
            <>
                <Header PageTitle={"Loading..."}/>
                <Loading/>
            </>
        ) : solverQuery.isError ? (
            <Error code="404" msg="Not Found. No solver found for the ID provided."/>
        ) : (
            <>
                <Header PageTitle={solverQuery.data?.name ?? `Solver ${id}`}/>
                <title>{`${solverQuery.data?.name} - Hypercubing Leaderboards`}</title>

                {user?.moderator && 
                    <Card className="m-2">
                        <CardContent className="text-sidebar-primary *:hover:underline flex flex-row gap-4">
                                <Link to={`/solver-submissions?id=${id}`}>User submissions</Link>
                                <Link to={`/audit-log/user?id=${id}`}>User audit log</Link>
                        </CardContent>
                    </Card>
                }

                <CategoryQuerySelector query={categoryQuery}/>

                {solverPbsQuery.isPending? (
                    <Loading/>
                ) : solverPbsQuery.isError ? (
                    <ErrorData word="solves"/>
                ) : (
                    solverPbsQuery.data && solverPbsQuery.data.length > 0 ? (
                        solverPbsQuery.data.map((group) => (
                            <div className="mb-4" key={group.group_name}>
                                <h3 className="px-2">{group.group_name}</h3>
                                <PbTable PBs={group.records} isFmc={isFmc}/>
                            </div>
                        ))
                    ) : (
                        <PbTable PBs={[]} isFmc={isFmc}/>
                    )
                )}

            </>
    )
    )
}

export default Solver;
