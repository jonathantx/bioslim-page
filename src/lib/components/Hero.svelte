<script>
  import heroSection from '../../assets/images/hero-section-6e85e5.png';
  import customerStars from '../../assets/images/customer-stars.svg';
  import bottle1 from '../../assets/images/bottle-1.png';
  import bottle3 from '../../assets/images/bottle-3.png';
  import bottle6 from '../../assets/images/bottle-6.png';
  import iconArrowRight from '../../assets/images/icon-arrow-right.svg';

  let selectedQuantity = $state(1);
  let selectedPrice = $state('subscribe');

  const quantities = [
    { value: 0, label: '1 Bottle', img: bottle1 },
    { value: 1, label: '3 Bottle', img: bottle3 },
    { value: 2, label: '6 Bottle', img: bottle6 },
  ];
</script>

<style>
  .hero-title {
    animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
  }
  .hero-panel {
    animation: slideInRight 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both;
  }
  .hero-btn {
    animation: fadeScale 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1.2s both;
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(60px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeScale {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
</style>

<section id="product" class="w-full flex justify-center px-0">
  <div class="w-full rounded-b-2xl overflow-hidden relative min-h-[700px] flex items-stretch"
       style="background: linear-gradient(90deg, rgba(0,0,0,0) 20%, rgba(0,0,0,0.85) 100%), url({heroSection}) center/cover no-repeat;">
    <div class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 pointer-events-none"></div>

    <div class="hero-title flex-1 flex items-end p-12 relative z-10">
      <div class="max-w-[400px] mb-8">
        <h1 class="font-serif text-7xl leading-none text-white drop-shadow-lg">BioSlim</h1>
        <h2 class="font-serif text-5xl leading-none text-white/80 mt-2">Cleanse</h2>
      </div>
    </div>

    <div class="flex items-center justify-end pr-8 py-8 relative z-10">
      <div class="hero-panel w-[420px] bg-gray-50/70 backdrop-blur-2xl rounded-2xl p-5 flex flex-col gap-4 shadow-2xl border border-white/30">
        <div class="flex flex-col gap-4">
          <div class="flex flex-col gap-2.5">
            <div class="flex items-center gap-1.5">
              <img src={customerStars} alt="stars" class="h-3" />
              <span class="text-xs text-gray-600">+500  BioSlim Customers</span>
            </div>
            <h3 class="font-serif text-5xl leading-none font-light text-gray-900">BioSlim Cleanse</h3>
            <p class="text-base leading-6 text-gray-600">The advanced, natural formula for digestive aid. Our supplement designed to support your body's natural processes</p>
          </div>

          <div class="flex flex-col gap-2">
            <span class="text-base font-medium text-gray-900">Select Quantity:</span>
            <div class="flex items-center gap-3 w-full">
              {#each quantities as q, i}
                <button
                  class="flex items-center gap-2 p-2.5 rounded-lg flex-1 transition-all duration-300 cursor-pointer
                    {selectedQuantity === i
                      ? 'bg-gray-50 border-2 border-green-600 shadow-md shadow-green-600/10'
                      : 'bg-white/40 border border-gray-400/40 hover:border-gray-500/60 hover:bg-white/60'}"
                  onclick={() => selectedQuantity = i}
                >
                  <img src={q.img} alt={q.label} class="w-6 h-6 object-cover rounded transition-transform duration-300 {selectedQuantity === i ? 'scale-110' : ''}" />
                  <span class="text-xs text-gray-800 font-medium">{q.label}</span>
                </button>
              {/each}
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-2 p-3 border border-green-600/40 rounded-xl bg-green-50/20">
          <span class="text-base font-medium text-gray-900">Choose your Price:</span>
          <div class="flex flex-col gap-2 p-3 border border-gray-300/60 rounded-lg bg-white/50">
            <button class="flex items-center justify-between w-full cursor-pointer group" onclick={() => selectedPrice = 'subscribe'}>
              <div class="flex items-center gap-2.5">
                <div class="w-[18px] h-[18px] rounded-full flex items-center justify-center transition-all duration-300 {selectedPrice === 'subscribe' ? 'bg-green-500 shadow-sm shadow-green-500/30' : 'bg-white border-2 border-gray-300'}">
                  {#if selectedPrice === 'subscribe'}<div class="w-2 h-2 bg-white rounded-full"></div>{/if}
                </div>
                <span class="text-base text-gray-900">Subscribe & Save</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-800 font-medium">$XX USD Per Month</span>
                <span class="text-xs text-gray-400 line-through">$XXX</span>
              </div>
            </button>
            <hr class="border-gray-200" />
            <div class="flex flex-col gap-1.5 pl-1">
              {#each ['Save XX% every month', 'Never run out – delivered to your door', 'Flexible: Modify or cancel anytime', 'Free Shipping'] as benefit}
                <div class="flex items-center gap-1.5">
                  <svg class="w-4 h-4 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 10l3 3 7-7" /></svg>
                  <span class="text-sm text-gray-700">{benefit}</span>
                </div>
              {/each}
            </div>
          </div>
          <div class="flex items-center gap-3 w-full py-1">
            <hr class="flex-1 border-gray-400/50" /><span class="text-xs text-gray-500 font-medium tracking-wider">OR</span><hr class="flex-1 border-gray-400/50" />
          </div>
          <div class="flex flex-col gap-3 p-3 border border-gray-300/60 rounded-lg bg-white/30 hover:bg-white/50 transition-colors">
            <div class="flex items-center justify-between w-full">
              <button class="flex items-center gap-2.5 cursor-pointer" onclick={() => selectedPrice = 'onetime'}>
                <div class="w-[18px] h-[18px] rounded-full flex items-center justify-center transition-all duration-300 {selectedPrice === 'onetime' ? 'bg-green-500' : 'bg-white border-2 border-gray-300'}">
                  {#if selectedPrice === 'onetime'}<div class="w-2 h-2 bg-white rounded-full"></div>{/if}
                </div>
                <span class="text-base text-gray-900">Buy One Time</span>
              </button>
              <span class="text-xs text-gray-700 font-medium">$XX USD</span>
            </div>
            <span class="text-sm text-gray-500">Only includes the Bottle & Content</span>
          </div>
        </div>

        <button class="hero-btn w-full flex items-center justify-center gap-2.5 bg-green-600 text-white rounded-xl py-4 text-lg font-medium
          hover:bg-green-700 hover:shadow-xl hover:shadow-green-600/20 active:scale-[0.98]
          transition-all duration-300 cursor-pointer animate-pulse-glow">
          <span>Call to Action</span>
          <img src={iconArrowRight} alt="" class="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
</section>
