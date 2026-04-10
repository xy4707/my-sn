'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Clapperboard,
  ImageIcon,
  ImagePlus,
  Sparkles,
  Type,
  Video,
} from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { SmartIcon } from '@/shared/blocks/common';
import { Button } from '@/shared/components/ui/button';
import { Highlighter } from '@/shared/components/ui/highlighter';
import { Input } from '@/shared/components/ui/input';
import { cn } from '@/shared/lib/utils';
import { Section } from '@/shared/types/blocks/landing';

import { SocialAvatars } from './social-avatars';

export function Hero({
  section,
  className,
}: {
  section: Section;
  className?: string;
}) {
  const highlightText = section.highlight_text ?? '';
  const hasPromptBox = Boolean(section.prompt_box);
  const modeTabs = section.mode_tabs || [
    { title: 'Text to Video' },
    { title: 'Image to Video' },
    { title: 'Reference to Video', badge: 'NEW' },
  ];

  const normalizedModes = modeTabs.map((item: any, idx: number) => {
    const text = (item.value || item.title || '').toString().toLowerCase();

    let value = item.value;
    if (!value) {
      if (text.includes('image')) value = 'image';
      else if (text.includes('reference')) value = 'reference';
      else value = 'text';
    }

    return {
      ...item,
      value,
      id: `${value}-${idx}`,
    };
  });

  const [activeMode, setActiveMode] = useState<string>(
    normalizedModes[0]?.value || 'text'
  );
  const [imageFileName, setImageFileName] = useState('');
  const [lastFrameFileName, setLastFrameFileName] = useState('');
  const [referenceFileName, setReferenceFileName] = useState('');
  const imageInputRef = useRef<HTMLInputElement>(null);
  const lastFrameInputRef = useRef<HTMLInputElement>(null);
  const referenceInputRef = useRef<HTMLInputElement>(null);

  const promptBox = section.prompt_box || {
    placeholder: 'Describe a scene to generate...',
    button_title: 'Generate ✨',
  };

  const getModeIcon = (value: string) => {
    if (value === 'image') return <ImageIcon className="h-4 w-4" />;
    if (value === 'reference') return <Clapperboard className="h-4 w-4" />;
    return <Type className="h-4 w-4" />;
  };

  let texts = null;
  if (highlightText) {
    texts = section.title?.split(highlightText, 2);
  }

  return (
    <section
      id={section.id}
      className={cn(
        'relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-10 md:pt-28',
        section.className,
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute top-[-12%] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#615bff]/25 blur-[90px]" />
        <div className="absolute right-[15%] bottom-[15%] h-52 w-52 rounded-full bg-[#2d8dff]/15 blur-[80px]" />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 text-center">
        {section.announcement && (
          <Link
            href={section.announcement.url || ''}
            target={section.announcement.target || '_self'}
            className="hover:bg-background/70 dark:hover:border-t-border bg-background/30 group mx-auto mb-6 flex w-fit items-center gap-4 rounded-full border border-white/10 px-3 py-1.5 shadow-xl shadow-black/30 backdrop-blur-md transition-colors duration-300 dark:border-t-white/10 dark:shadow-black/50"
          >
            <span className="text-foreground text-sm">
              {section.announcement.title}
            </span>
            <span className="dark:border-background block h-4 w-0.5 border-l bg-white/40 dark:bg-zinc-700"></span>

            <div className="bg-background/60 group-hover:bg-muted size-6 overflow-hidden rounded-full duration-500">
              <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3" />
                </span>
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {texts && texts.length > 0 ? (
          <h1 className="text-foreground text-4xl font-semibold text-balance sm:text-6xl md:text-7xl">
            {texts[0]}
            <Highlighter
              action="underline"
              color="#FF9800"
              isView={true}
              className="my-4 text-[#5a53ff]"
            >
              {highlightText}
            </Highlighter>
            {texts[1]}
          </h1>
        ) : (
          <h1 className="text-foreground text-4xl font-semibold text-balance sm:text-6xl md:text-7xl">
            {section.title}
          </h1>
        )}

        <p
          className="text-muted-foreground mx-auto mt-6 mb-8 max-w-2xl text-base text-balance sm:text-lg"
          dangerouslySetInnerHTML={{ __html: section.description ?? '' }}
        />

        {hasPromptBox && (
          <div className="mx-auto mt-8 w-full max-w-4xl">
            <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/20 bg-[linear-gradient(180deg,rgba(17,22,44,0.78),rgba(7,10,24,0.86))] p-1.5 shadow-[0_8px_38px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              {normalizedModes.map((item: any) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMode(item.value)}
                  className={cn(
                    'flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85 transition-all duration-300 sm:text-sm',
                    activeMode === item.value
                      ? 'border border-[#7d77ff]/45 bg-[linear-gradient(180deg,rgba(96,90,255,0.28),rgba(88,83,255,0.18))] text-white shadow-[0_0_0_1px_rgba(124,118,255,0.25)_inset,0_8px_20px_rgba(88,83,255,0.28)]'
                      : 'hover:bg-white/8 hover:text-white'
                  )}
                >
                  {item.icon ? (
                    <SmartIcon name={item.icon as string} size={14} />
                  ) : (
                    getModeIcon(item.value)
                  )}
                  <span>{item.title}</span>
                  {item.badge && (
                    <span className="rounded-full bg-[#5a53ff] px-1.5 py-0.5 text-[10px] leading-none text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div
              className={cn(
                'mt-4 rounded-2xl bg-[linear-gradient(180deg,rgba(9,12,28,0.9),rgba(3,5,16,0.92))] backdrop-blur-xl',
                activeMode === 'text'
                  ? 'border-none bg-transparent p-0 shadow-none'
                  : 'border border-white/15 p-3 shadow-[0_16px_50px_rgba(0,0,0,0.55)]'
              )}
            >
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setImageFileName(file?.name || '');
                }}
              />
              <input
                ref={lastFrameInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setLastFrameFileName(file?.name || '');
                }}
              />
              <input
                ref={referenceInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setReferenceFileName(file?.name || '');
                }}
              />

              {activeMode === 'image' && (
                <div className="mb-3 grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="group relative rounded-2xl border border-[#5a53ff66] bg-gradient-to-r from-[#2a2f77]/55 to-[#121842]/55 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7670ffcc] hover:shadow-[0_10px_30px_rgba(88,83,255,0.25)]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-white/10 bg-black/30">
                        <ImagePlus className="h-8 w-8 text-white/50" />
                      </div>
                      <div>
                        <p className="text-base font-semibold text-white">
                          First Frame
                        </p>
                        <p className="text-sm text-white/60">
                          {imageFileName || 'Click to replace'}
                        </p>
                      </div>
                    </div>
                    <span className="absolute top-1/2 right-4 h-3 w-3 -translate-y-1/2 rounded-full bg-[#5a53ff]" />
                  </button>

                  <ArrowRight className="mx-auto h-5 w-5 text-white/35" />

                  <button
                    type="button"
                    onClick={() => lastFrameInputRef.current?.click()}
                    className="group rounded-2xl border border-dashed border-white/20 bg-black/30 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/35">
                        <ImagePlus className="h-7 w-7 text-white/40" />
                      </div>
                      <div>
                        <p className="text-base font-semibold text-white">
                          Last Frame
                        </p>
                        <p className="text-sm text-white/55">
                          {lastFrameFileName || 'Optional'}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              )}

              {activeMode === 'reference' && (
                <button
                  type="button"
                  onClick={() => referenceInputRef.current?.click()}
                  className="mb-3 flex w-full items-center gap-4 rounded-2xl border border-dashed border-white/20 bg-black/30 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/35">
                    <Video className="h-7 w-7 text-white/45" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">
                      {promptBox.reference_upload_title ||
                        'Upload reference video'}
                    </p>
                    <p className="text-sm text-white/55">
                      {referenceFileName || 'MP4/MOV, up to 50MB'}
                    </p>
                  </div>
                </button>
              )}

              <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-[linear-gradient(180deg,rgba(2,5,17,0.92),rgba(1,4,14,0.96))] p-2.5 sm:flex-row sm:items-center">
                <div className="flex h-11 flex-1 items-center gap-3 rounded-xl px-5 text-white/65">
                  <Sparkles className="h-4 w-4 text-[#7f79ff]" />
                  <Input
                    className="h-9 border-none bg-transparent px-0 text-sm text-white placeholder:text-white/55 focus-visible:ring-0"
                    placeholder={
                      activeMode === 'image'
                        ? promptBox.image_placeholder ||
                          'Describe how to animate this image...'
                        : activeMode === 'reference'
                          ? promptBox.reference_placeholder ||
                            'Describe what to keep from the reference video...'
                          : promptBox.text_placeholder ||
                            promptBox.placeholder ||
                            'Describe your video idea'
                    }
                  />
                </div>

                <Button
                  className="h-11 min-w-38 rounded-xl bg-[linear-gradient(135deg,#5a53ff,#7c69ff)] px-8 text-white shadow-[0_10px_24px_rgba(90,83,255,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,#6a62ff,#8b77ff)]"
                  type="button"
                >
                  {promptBox.button_title || 'Generate ✨'}
                </Button>
              </div>

              {promptBox.hint && (
                <p className="mt-2 text-left text-xs text-white/55">
                  {promptBox.hint}
                </p>
              )}
            </div>
          </div>
        )}

        {!hasPromptBox && section.buttons && (
          <div className="flex items-center justify-center gap-4">
            {section.buttons.map((button, idx) => (
              <Button
                asChild
                size={button.size || 'default'}
                variant={button.variant || 'default'}
                className="px-4 text-sm"
                key={idx}
              >
                <Link href={button.url ?? ''} target={button.target ?? '_self'}>
                  {button.icon && <SmartIcon name={button.icon as string} />}
                  <span>{button.title}</span>
                </Link>
              </Button>
            ))}
          </div>
        )}

        {section.tip && (
          <p
            className="text-muted-foreground mt-6 block text-center text-sm"
            dangerouslySetInnerHTML={{ __html: section.tip ?? '' }}
          />
        )}

        {section.show_avatars && (
          <SocialAvatars tip={section.avatars_tip || ''} />
        )}
      </div>

      {(section.image?.src || section.image_invert?.src) && (
        <div className="border-foreground/10 relative mt-8 border-y sm:mt-16">
          <div className="relative z-10 mx-auto max-w-6xl border-x px-3">
            <div className="border-x">
              <div
                aria-hidden
                className="h-3 w-full bg-[repeating-linear-gradient(-45deg,var(--color-foreground),var(--color-foreground)_1px,transparent_1px,transparent_4px)] opacity-5"
              />
              {section.image_invert?.src && (
                <Image
                  className="border-border/25 relative z-2 hidden w-full border dark:block"
                  src={section.image_invert.src}
                  alt={section.image_invert.alt || section.image?.alt || ''}
                  width={
                    section.image_invert.width || section.image?.width || 1200
                  }
                  height={
                    section.image_invert.height || section.image?.height || 630
                  }
                  sizes="(max-width: 768px) 100vw, 1200px"
                  loading="lazy"
                  fetchPriority="high"
                  quality={75}
                  unoptimized={section.image_invert.src.startsWith('http')}
                />
              )}
              {section.image?.src && (
                <Image
                  className="border-border/25 relative z-2 block w-full border dark:hidden"
                  src={section.image.src}
                  alt={section.image.alt || section.image_invert?.alt || ''}
                  width={
                    section.image.width || section.image_invert?.width || 1200
                  }
                  height={
                    section.image.height || section.image_invert?.height || 630
                  }
                  sizes="(max-width: 768px) 100vw, 1200px"
                  loading="lazy"
                  fetchPriority="high"
                  quality={75}
                  unoptimized={section.image.src.startsWith('http')}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {(section.background_video?.src || section.background_image?.src) && (
        <div className="absolute inset-0 -z-10 hidden h-full w-full overflow-hidden md:block">
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/35 via-black/50 to-black/70" />
          {section.background_video?.src ? (
            <video
              className="h-full w-full object-cover opacity-60"
              autoPlay
              loop
              muted
              playsInline
              preload={section.background_video.preload || 'metadata'}
              poster={section.background_video.poster}
            >
              <source src={section.background_video.src} />
            </video>
          ) : (
            <Image
              src={section.background_image?.src || ''}
              alt={section.background_image?.alt || ''}
              className="object-cover opacity-60 blur-[0px]"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 0vw, 100vw"
              quality={70}
              unoptimized={(section.background_image?.src || '').startsWith(
                'http'
              )}
            />
          )}
        </div>
      )}
    </section>
  );
}
