import CategoryQuerySelector from "@/components/category-query-selector"
import ErrorData from "@/components/error-data"
import Header from "@/components/header"
import Loading from "@/components/loading"
import DistinctTable from "@/components/table/distinct-table"
import RecordTable from "@/components/table/record-table"
import { useAuth } from "@/lib/auth-context"
import { getDistinctRecords, getGroupedWorldRecords } from "@/lib/api/solves"
import { category_query_to_url_params, url_params_to_category_query } from "@/lib/utils"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"


function WorldRecords() {
    const [searchParams] = useSearchParams();

    const { user } = useAuth()

    const categoryQuery = useMemo(
        () => url_params_to_category_query(searchParams),
        [searchParams]
    )

    const isDistinct = categoryQuery.distinct
    const isFmc = searchParams.get("event") === "fmc" || searchParams.get("event") === "fmcca"

    const worldRecordsQuery = useQuery({
        queryKey: ["world-records", searchParams.toString()],
        queryFn: () => getGroupedWorldRecords(categoryQuery),
        enabled: !isDistinct,
    })
    
    const distinctRecordsQuery = useQuery({
        queryKey: ["distinct-records"],
        queryFn: () => getDistinctRecords(),
        enabled: isDistinct,
    })

    return (
        <>
            <Header PageTitle="World Records" excludeBreadcrumbs/>

            {user?.moderator && 
            <Card className="m-2">
                <CardContent className="*:link flex flex-row gap-4">
                        <Link to="/pending-submissions">Pending submissions</Link>
                        <Link to="/audit-log/general">General audit log</Link>
                        <Link to="/categories">Categories</Link>
                        <Link to="/users">Users</Link>
                </CardContent>
            </Card>
            }

            <CategoryQuerySelector query={categoryQuery} showAggregates/>

            {isDistinct ?
                <>
                    {distinctRecordsQuery.isPending? (
                        <Loading/>
                    ) : distinctRecordsQuery.isError ? (
                        <ErrorData word="distinct records" />
                    ) : (
                        <DistinctTable Records={distinctRecordsQuery.data ?? []}/>
                    )}
                   
                </>
            :
                <>
                    {worldRecordsQuery.isPending? (
                        <Loading/>
                    ) : worldRecordsQuery.isError ? (
                        <ErrorData word="world records" />
                    ) : (
                        worldRecordsQuery.data && worldRecordsQuery.data.length > 0 ? (
                            worldRecordsQuery.data.map((group) => (
                                <div className="mb-4" key={group.group_name}>
                                    <h3 className="px-2">{group.group_name}</h3>
                                    <RecordTable params={category_query_to_url_params(categoryQuery)} Records={group.records} isFmc={isFmc}/>
                                </div>
                            ))
                        ) : (
                            <RecordTable params={category_query_to_url_params(categoryQuery)} Records={[]} isFmc={isFmc}/>
                        )
                    )}
                </>
            }
        </>
    )

}

export default WorldRecords
