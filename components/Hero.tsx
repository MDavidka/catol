export function Hero() {
  return (
    <>
      {/* Video background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="relative w-[150%] aspect-square max-w-[800px] md:w-[800px] md:h-[800px] flex-shrink-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source
              src="https://cdn.sceneai.art/Hero%20Section%20Video/c653421c-6cd9-472a-811a-b833dd320372.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </div>

      {/* Bottom-aligned hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end px-6 text-center pb-4 md:pb-8 pt-24 mt-auto">
        {/* Version pill */}
        <div className="animate-on-load delay-200 inline-flex items-center bg-white border border-black/10 hover:border-black/20 rounded-full px-1.5 py-1.5 pr-4 mb-8 md:mb-10 shadow-sm transition-colors">
          <span className="inline-flex items-center justify-center bg-black text-white rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">
            New
          </span>
          <span className="ml-3 text-[10px] font-medium uppercase tracking-[0.15em] text-black">
            VERSION V.1.02 HAS BEEN LAUNCHED!
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-on-load delay-300 text-black text-[36px] md:text-[44px] lg:text-[56px] font-medium leading-[1.1] tracking-[-0.02em] max-w-[800px]">
          Strategic AI to Scale Your{' '}
          <br className="hidden md:block" />
          Business Growth.
        </h1>

        {/* Subheadline */}
        <p className="animate-on-load delay-400 text-black/60 text-[16px] md:text-[18px] font-light mt-6 mb-10 max-w-[600px] leading-relaxed">
          Transform complex workflows into intelligent, streamlined systems. We
          build AI solutions that move in sync with your team&apos;s rhythm.
        </p>

        {/* CTA Button */}
        <a
          href="#"
          className="animate-on-load delay-500 group inline-flex items-center bg-[#7e22ce] hover:bg-[#6b21a8] text-white border border-transparent pl-6 pr-2 py-2 rounded-full font-medium text-[15px] gap-4 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          Start Your AI
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#7e22ce]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </a>
      </div>
    </>
  );
}
