<script>
  import { animateOnScroll } from '../animate.js';
  import iconFlowerLotus from '../../assets/images/icon-flower-lotus.svg';
  import iconAsterisk from '../../assets/images/icon-asterisk.svg';
  import iconPlant from '../../assets/images/icon-plant.svg';
  import capsuleImage from '../../assets/images/capsule-image.png';
  import starsGroup from '../../assets/images/stars-group.svg';
  import starsSmall from '../../assets/images/stars-small.svg';
</script>

<section id="why" class="w-full flex justify-center">
  <div class="w-full max-w-[1040px] flex flex-col gap-5">
    <h2 use:animateOnScroll class="font-serif text-4xl leading-10 font-light text-gray-900">Why BioSlim?</h2>

    <div use:animateOnScroll={{ stagger: 150 }} class="flex items-stretch gap-4 w-full" style="height: 420px;">
      <div data-animate class="flex-1 rounded-lg shadow-lg overflow-hidden p-5 flex flex-col gap-4 relative group"
           style="background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 100%), url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80') center/cover;">

        <div class="flex flex-col gap-4 relative z-10">
          <div class="flex items-center gap-3 bg-gray-300/50 backdrop-blur-xl rounded-lg px-4 py-3 w-fit border border-white/20 transition-transform duration-500 group-hover:scale-105">
            <div class="flex flex-col gap-1.5">
              <div class="flex items-center justify-between gap-3">
                <span class="font-serif text-5xl leading-none font-light text-gray-900">92%</span>
                <img src={iconFlowerLotus} alt="" class="w-5 h-5 invert opacity-70" />
              </div>
              <span class="text-sm text-gray-800">Feel Lighter & More Regular</span>
            </div>
          </div>
          <div class="flex flex-col gap-3 bg-gray-300/50 backdrop-blur-xl rounded-lg p-4 w-fit border border-white/20">
            <img src={capsuleImage} alt="Capsules" class="w-[140px] h-auto rounded-md" />
            <span class="text-sm text-gray-800 font-medium">Capsules A Day</span>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4 flex-1">
        <div class="flex gap-4 flex-1">
          <div data-animate class="flex-1 rounded-lg p-5 flex flex-col gap-3 relative overflow-hidden group transition-transform duration-500 hover:-translate-y-1"
               style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);">
            <div class="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div class="absolute top-6 left-6 w-16 h-16 rounded-full bg-gradient-to-br from-red-500/20 to-purple-500/20 blur-xl"></div>
            <div class="flex flex-col gap-3 relative z-10">
              <div class="flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-lg px-3 py-1.5 w-fit border border-white/10">
                <img src={iconAsterisk} alt="" class="w-5 h-5" />
                <span class="text-sm text-gray-100 font-medium">The Problem</span>
              </div>
              <p class="text-base text-gray-200 leading-relaxed">Modern life can leave our bodies feeling burdened and out of sync.</p>
            </div>
          </div>

          <div data-animate class="flex-1 rounded-lg p-5 flex flex-col gap-3 relative overflow-hidden shadow-lg group transition-transform duration-500 hover:-translate-y-1"
               style="background: linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%);">
            <div class="absolute inset-0 bg-gradient-to-br from-green-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div class="absolute top-6 left-6 w-16 h-16 rounded-full bg-gradient-to-br from-green-400/20 to-emerald-300/20 blur-xl"></div>
            <div class="flex flex-col gap-3 relative z-10">
              <div class="flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-lg px-3 py-1.5 w-fit border border-white/10">
                <img src={iconPlant} alt="" class="w-5 h-5" />
                <span class="text-sm text-gray-100 font-medium">The Solution</span>
              </div>
              <p class="text-base text-gray-200 leading-relaxed">We offer a thoughtfully crafted, natural blend to gently guide your system back to balance.</p>
            </div>
          </div>
        </div>

        <div data-animate class="rounded-lg px-6 py-5 flex items-center gap-5 group transition-transform duration-500 hover:scale-[1.02]"
             style="background: linear-gradient(135deg, #166534 0%, #15803d 50%, #16a34a 100%); box-shadow: 0 10px 30px -5px rgba(22, 163, 74, 0.3);">
          <img src={starsGroup} alt="Stars" class="w-20 h-12 animate-float" />
          <div class="flex flex-col gap-0.5">
            <span class="text-3xl font-medium text-white">+500</span>
            <div class="flex items-center gap-2">
              <img src={starsSmall} alt="" class="h-[18px]" />
              <span class="text-base text-white/80">BioSlim Customers</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
