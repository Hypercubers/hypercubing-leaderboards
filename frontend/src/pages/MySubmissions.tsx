import Header from "@/components/header"
import MySubmissionsTable from "@/components/table/my-submissions-table";
import { useAuth } from "@/lib/auth-context";
import { getUserSubmissions } from "@/lib/api/solves"
import { useQuery } from "@tanstack/react-query";
import Loading from "@/components/loading";
import ErrorData from "@/components/error-data";


function MySubmissions() {

    const {user} = useAuth()

    const mySubmissionsQuery = useQuery({
        queryKey: ["my-submissions", user?.id],
        queryFn: () => getUserSubmissions(user?.id ?? null),
        enabled: !!user?.id,
    })

    return (
        <>
            <Header PageTitle="My submissions"/>
            <title>{`My submissions - Hypercubing Leaderboards`}</title>
            {mySubmissionsQuery.isPending? (
                <Loading/>
            ) : mySubmissionsQuery.isError ? (
                <ErrorData word="your submissions"/>
            ): (
                <MySubmissionsTable FullSolves={mySubmissionsQuery.data ?? []}/>
            )}
        </>
    )
}

export default MySubmissions
