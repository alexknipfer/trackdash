import { CardGrid } from '#/components/card-grid';
import { GlassPanel } from '#/components/glass-panel';
import { Skeleton, SkeletonCircle, SkeletonText } from '#/components/skeleton';

export function OverviewSkeleton() {
	return (
		<div className="space-y-4">
			<GlassPanel className="p-5 sm:p-7">
				<div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
					<SkeletonCircle className="size-20" />
					<div className="flex-1 space-y-3">
						<Skeleton className="h-3 w-20" />
						<Skeleton className="h-8 w-2/3" />
						<Skeleton className="h-4 w-1/2" />
					</div>
				</div>
			</GlassPanel>
			<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
				{Array.from({ length: 4 }, (_, index) => (
					<Skeleton className="h-[4.9rem]" key={index} />
				))}
			</div>
			<div className="grid gap-4 lg:grid-cols-2">
				{Array.from({ length: 2 }, (_, index) => (
					<GlassPanel className="p-4" key={index}>
						<Skeleton className="mb-4 h-4 w-28" />
						<div className="space-y-2.5">
							{Array.from({ length: 6 }, (_, row) => (
								<div className="flex items-center gap-3" key={row}>
									<Skeleton className="size-11 shrink-0" />
									<SkeletonText className="flex-1" />
								</div>
							))}
						</div>
					</GlassPanel>
				))}
			</div>
		</div>
	);
}

export function ListPageSkeleton({
	rows = 10,
	circular = false,
	withHeader = true
}: {
	rows?: number;
	circular?: boolean;
	withHeader?: boolean;
}) {
	return (
		<div className="space-y-4">
			{withHeader && (
				<div className="space-y-3 pb-2">
					<Skeleton className="h-3 w-24" />
					<Skeleton className="h-9 w-64 max-w-full" />
				</div>
			)}
			<GlassPanel className="p-3">
				<div className="space-y-2">
					{Array.from({ length: rows }, (_, index) => (
						<div className="flex items-center gap-3 px-1 py-1" key={index}>
							{circular ? (
								<SkeletonCircle className="size-11 shrink-0" />
							) : (
								<Skeleton className="size-11 shrink-0" />
							)}
							<div className="flex-1 space-y-2">
								<Skeleton className="h-3.5 w-2/5" />
								<Skeleton className="h-3 w-1/4" />
							</div>
							<Skeleton className="h-3 w-10" />
						</div>
					))}
				</div>
			</GlassPanel>
		</div>
	);
}

export function GridPageSkeleton({
	count = 18,
	circular = true,
	square = false,
	withHeader = true
}: {
	count?: number;
	circular?: boolean;
	square?: boolean;
	withHeader?: boolean;
}) {
	return (
		<div className="space-y-4">
			{withHeader && (
				<div className="space-y-3 pb-2">
					<Skeleton className="h-3 w-24" />
					<Skeleton className="h-9 w-64 max-w-full" />
				</div>
			)}
			<CardGrid>
				{Array.from({ length: count }, (_, index) => (
					<div className="flex flex-col items-center gap-2" key={index}>
						<Skeleton
							className={
								square
									? 'aspect-square w-full rounded-[1.15rem]'
									: circular
										? 'aspect-square w-full rounded-full'
										: 'aspect-square w-full'
							}
						/>
						<Skeleton className="h-3.5 w-3/4" />
						<Skeleton className="h-2.5 w-1/2" />
					</div>
				))}
			</CardGrid>
		</div>
	);
}

export function DetailPageSkeleton({
	circular = false
}: {
	circular?: boolean;
}) {
	return (
		<div className="space-y-4">
			<Skeleton className="h-4 w-28" />
			<GlassPanel className="p-5 sm:p-7">
				<div className="flex flex-col items-center gap-5 sm:flex-row sm:items-end">
					<Skeleton
						className={
							circular
								? 'size-40 rounded-full sm:size-48'
								: 'size-40 rounded-[1.5rem] sm:size-52'
						}
					/>
					<div className="w-full flex-1 space-y-3">
						<Skeleton className="h-3 w-20" />
						<Skeleton className="h-10 w-3/4" />
						<Skeleton className="h-4 w-1/2" />
						<Skeleton className="mt-2 h-9 w-40 rounded-full" />
					</div>
				</div>
			</GlassPanel>
			<GlassPanel className="p-4">
				<Skeleton className="mb-4 h-4 w-28" />
				<div className="space-y-2.5">
					{Array.from({ length: 6 }, (_, index) => (
						<div className="flex items-center gap-3" key={index}>
							<Skeleton className="size-11 shrink-0" />
							<SkeletonText className="flex-1" />
						</div>
					))}
				</div>
			</GlassPanel>
		</div>
	);
}
