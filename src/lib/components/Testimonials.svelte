<script>
  import { animateOnScroll } from '../animate.js';
  import testimonialBg from '../../assets/images/testimonial-bg.png';
  import reviewStars from '../../assets/images/review-stars.svg';
</script>

<section class="w-full flex justify-center">
  <div use:animateOnScroll={{ y: 50, duration: 1000 }}
       class="w-full max-w-[1040px] rounded-2xl overflow-hidden"
       style="background: linear-gradient(135deg, #064e3b 0%, #065f46 30%, #047857 60%, #059669 100%);">

    <h2 class="font-serif text-5xl leading-none text-gray-50 px-16 pt-14 pb-6 text-center">
      Find Your Balance from Within
    </h2>

    <div use:animateOnScroll={{ stagger: 200, delay: 200 }} class="flex gap-5 px-6 pb-8">
      <div data-animate class="flex flex-col flex-1">
        <div class="relative rounded-2xl overflow-hidden h-full min-h-[400px] group">
          <img src={testimonialBg} alt="" class="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
          <div class="relative z-10 p-5 flex flex-col justify-end h-full">
            <div class="bg-black/30 backdrop-blur-xl border border-white/20 rounded-2xl p-5 flex flex-col gap-3.5 transition-transform duration-500 group-hover:translate-y-[-4px]">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 shadow-lg shadow-green-500/30"></div>
                <div class="flex flex-col gap-1">
                  <div class="flex items-center gap-2">
                    <span class="font-serif text-2xl text-white">Isabelle J.</span>
                    <img src={reviewStars} alt="5 stars" class="h-3" />
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs text-white/80 bg-white/15 rounded-full px-2.5 py-0.5 backdrop-blur-sm">36</span>
                    <span class="text-xs text-white/80 bg-white/15 rounded-full px-2.5 py-0.5 backdrop-blur-sm">Seattle, WA</span>
                  </div>
                </div>
              </div>
              <div class="flex flex-col gap-1.5">
                <span class="text-base font-medium text-white">Finally Something</span>
                <p class="text-sm text-white/80 leading-relaxed">I've struggled with digestive issues for years, and BioSlim has made such a difference. I feel lighter, more regular, and just generally better. It's gentle but effective. Highly recommend!"</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div data-animate class="flex flex-col gap-5 flex-1">
        <div class="bg-black/25 backdrop-blur-xl border border-white/15 rounded-2xl p-5 flex gap-4 transition-all duration-500 hover:bg-black/30 hover:border-white/25">
          <div class="flex flex-col gap-3 min-w-[140px]">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 shadow-lg shadow-orange-500/30"></div>
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-2">
                  <span class="font-serif text-2xl text-white">James P.</span>
                  <img src={reviewStars} alt="5 stars" class="h-3" />
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-xs text-white/80 bg-white/15 rounded-full px-2.5 py-0.5">56</span>
                  <span class="text-xs text-white/80 bg-white/15 rounded-full px-2.5 py-0.5">Washington</span>
                </div>
              </div>
            </div>
          </div>
          <div class="flex flex-col gap-1.5">
            <span class="text-base font-medium text-white">My Go-To for Wellness</span>
            <p class="text-sm text-white/80 leading-relaxed">As someone who cares about natural ingredients, I was impressed with the formula. It supports my digestion without any harshness</p>
          </div>
        </div>

        <div class="flex-1 rounded-2xl p-7 flex flex-col justify-between relative overflow-hidden border border-white/20 transition-all duration-500 hover:border-white/30"
             style="background: linear-gradient(135deg, rgba(6,78,59,0.8) 0%, rgba(4,120,87,0.6) 100%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), 0 20px 50px -10px rgba(0,0,0,0.3);">
          <div class="absolute inset-0 animate-shimmer pointer-events-none"></div>
          <span class="text-7xl text-white/30 leading-none font-serif relative z-10">&ldquo;</span>
          <div class="flex flex-col gap-3 relative z-10">
            <p class="font-serif text-2xl leading-8 font-extralight text-white">&ldquo;BioSlim has become<br/>my daily ritual,<br/>it keeps me on track for the day.&rdquo;</p>
            <span class="text-sm text-white/60">May B., 58 Years old.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
