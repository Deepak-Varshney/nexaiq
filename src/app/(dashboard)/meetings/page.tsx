import { LoadingState } from '@/components/loading-state';
import { auth } from '@/lib/auth';
import { MeetingssListHeader } from '@/modules/meetings/ui/components/meetings-list-header';
import { MeetingsView } from '@/modules/meetings/ui/views/meetings-view'
import { getQueryClient, trpc } from '@/trpc/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import type { SearchParams } from 'nuqs';
import { Suspense } from 'react';
interface Props {
    searchParams: Promise<SearchParams>
}

const Page = async () => {

    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session) {
        redirect("/sign-in")
    }
    const queryClient = getQueryClient();
    void queryClient.prefetchQuery(trpc.meetings.getmany.queryOptions({}))
    return (
        <>
            <HydrationBoundary state={dehydrate(queryClient)} >
                <MeetingssListHeader />
                <Suspense fallback={<LoadingState title='Loding Meetings' description='This may take a few moments' />}>
                    <MeetingsView />
                </Suspense>
            </HydrationBoundary>
        </>
    )
}
export default Page;