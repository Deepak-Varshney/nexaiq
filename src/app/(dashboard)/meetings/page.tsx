import { LoadingState } from '@/components/loading-state';
import { MeetingsView } from '@/modules/meetings/ui/views/meetings-view'
import { getQueryClient, trpc } from '@/trpc/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import type { SearchParams } from 'nuqs';
import { Suspense } from 'react';
interface Props {
    searchParams: Promise<SearchParams>
}

const Page = () => {
    const queryClient = getQueryClient();
    void queryClient.prefetchQuery(trpc.meetings.getmany.queryOptions({}))
    return (
        <HydrationBoundary state={dehydrate(queryClient)} >
            <Suspense fallback={<LoadingState title='Loding Meetings' description='This may take a few moments' />}>
                <MeetingsView />
            </Suspense>
        </HydrationBoundary>
    )
}
export default Page;