import { getReferenceById, getReferences } from '@/lib/data/references';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import EscKeyNavigation from '@/components/EscKeyNavigation';

export async function generateStaticParams() {
  const references = await getReferences();
  return references.map((ref) => ({
    id: ref.id,
  }));
}

export default async function ReferenceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const refItem = await getReferenceById(resolvedParams.id);

  if (!refItem) {
    notFound();
  }

  const fallbackHref =
    refItem.majorCategory === 'POSTERS'
      ? '/#posters'
      : refItem.majorCategory === 'FURNITURE'
      ? '/#furniture'
      : refItem.majorCategory === 'FASHION'
      ? '/#fashion'
      : refItem.majorCategory === 'MOTION'
      ? '/#motion'
      : '/';

  return (
    <main className="min-h-screen bg-white text-black p-6 md:p-12 flex flex-col justify-between select-none">
      <EscKeyNavigation fallbackHref={fallbackHref} />
      <div>
        {/* Header */}
        <div className="flex justify-between items-baseline mb-8">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <Link href="/" className="text-[14px] no-underline">
              ref-archive
            </Link>
            <a
              href="https://kindaofficial.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] opacity-40 hover:opacity-100 transition-opacity no-underline text-black"
            >
              arranged by kinda official
            </a>
          </div>
          <Link href={fallbackHref} className="text-[14px] no-underline">
            목록
          </Link>
        </div>

        {/* Title */}
        <h1 className="text-[18px] font-normal mb-8">{refItem.title}</h1>

        {/* Large Capture */}
        {(() => {
          const isPoster = refItem.majorCategory === 'POSTERS' || refItem.aspectRatio === 'portrait';
          return (
            <div
              style={{ aspectRatio: isPoster ? '3 / 4' : '16 / 10' }}
              className={`relative w-full ${isPoster ? 'max-w-xl aspect-[3/4]' : 'max-w-5xl aspect-[16/10]'} mb-8 bg-white overflow-hidden`}
            >
              <Image
                src={refItem.imageUrl}
                alt={refItem.title}
                fill
                sizes="100vw"
                className="object-contain object-top"
                unoptimized
              />
            </div>
          );
        })()}

        {/* Summary, Reference, Link */}
        {(() => {
          const isPoster = refItem.majorCategory === 'POSTERS' || refItem.aspectRatio === 'portrait';
          const isFurniture = refItem.majorCategory === 'FURNITURE';
          const isFashion = refItem.majorCategory === 'FASHION';
          const isMotion = refItem.majorCategory === 'MOTION';
          return (
            <div className="space-y-4 max-w-5xl text-[14px] leading-relaxed">
              {isFurniture || isFashion ? (
                <>
                  <p>
                    <span className="opacity-60">{isFashion ? '소재: ' : '재료·매체: '}</span>
                    {refItem.shortDesc}
                  </p>
                  <p>
                    <span className="opacity-60">참고 포인트: </span>
                    {refItem.anatomy}
                  </p>
                  <p>
                    <span className="opacity-60">정보: </span>
                    {refItem.principle}
                  </p>
                </>
              ) : isMotion ? (
                <>
                  <p>
                    <span className="opacity-60">분야·도구: </span>
                    {refItem.shortDesc}
                  </p>
                  <p>
                    <span className="opacity-60">참고 포인트: </span>
                    {refItem.anatomy}
                  </p>
                  <p>
                    <span className="opacity-60">정보: </span>
                    {refItem.principle}
                  </p>
                </>
              ) : (
                <>
                  {refItem.anatomy ? (
                    <p>
                      <span className="opacity-60">요약: </span>
                      {refItem.anatomy}
                    </p>
                  ) : null}
                  {refItem.principle ? (
                    <p>
                      <span className="opacity-60">참고: </span>
                      {refItem.principle}
                    </p>
                  ) : null}
                </>
              )}
              <p>
                <span className="opacity-60">웹사이트: </span>
                <a
                  href={refItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {isPoster
                    ? refItem.url.includes('unbserved.com')
                      ? 'Unbserved 레퍼런스 원본 보기 ↗'
                      : '핀터레스트 레퍼런스 탐색 ↗'
                    : isFurniture || isFashion
                    ? `${refItem.title} 공식 웹페이지 / 정보 바로가기 ↗`
                    : isMotion
                    ? `${refItem.url} ↗`
                    : refItem.url}
                </a>
              </p>

              {/* Embedded Representative Works for MOTION */}
              {isMotion && refItem.featuredWorks && refItem.featuredWorks.length > 0 && (
                <div className="pt-8 mt-8 border-t border-black/10 space-y-6">
                  <div className="flex items-baseline justify-between">
                    <h2 className="text-[15px] font-medium tracking-tight">
                      대표작 모음 <span className="text-[12px] opacity-50">[{refItem.featuredWorks.length}편]</span>
                    </h2>
                    <span className="text-[12px] opacity-40">YouTube / Vimeo 임베드</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {refItem.featuredWorks.map((work, i) => (
                      <div
                        key={work.embedUrl}
                        className={`space-y-2 ${
                          refItem.featuredWorks && refItem.featuredWorks.length === 3 && i === 0
                            ? 'md:col-span-2'
                            : ''
                        }`}
                      >
                        <div className="relative w-full aspect-video bg-black border border-black/10 overflow-hidden">
                          <iframe
                            src={work.embedUrl}
                            title={work.title}
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full border-0"
                          />
                        </div>
                        <div className="flex items-baseline justify-between gap-3 text-[13px]">
                          <div className="min-w-0">
                            <span className="opacity-40 mr-1.5 font-mono text-[11px]">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="font-normal">{work.title}</span>
                            {work.duration && (
                              <span className="ml-2 text-[11px] opacity-40 font-mono">{work.duration}</span>
                            )}
                          </div>
                          <a
                            href={work.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[12px] opacity-50 hover:opacity-100 underline underline-offset-4 shrink-0"
                          >
                            원본 ↗
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </div>

      <div className="mt-12 pt-6">
        <Link href={fallbackHref} className="text-[14px] underline underline-offset-4">
          목록으로 돌아가기 (ESC)
        </Link>
      </div>
    </main>
  );
}
