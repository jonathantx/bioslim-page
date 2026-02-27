<script>
  import { animateOnScroll } from '../animate.js';
  import iconLeaf from '../../assets/images/icon-leaf.svg';
  import iconPottedPlant from '../../assets/images/icon-potted-plant.svg';
  import iconFlowerTulip from '../../assets/images/icon-flower-tulip.svg';
  import iconMeteor from '../../assets/images/icon-meteor.svg';

  const cards = [
    {
      tag: 'Gentle & Effective',
      tagIcon: iconPottedPlant,
      text: 'Oat Bran, Prune Fruit, and Fennel Seed.',
      bg: 'linear-gradient(160deg, #166534 0%, #15803d 40%, #22c55e 100%)',
    },
    {
      tag: 'Advanced Botanical Formula',
      tagIcon: iconFlowerTulip,
      text: 'Acai Berry, Rhubarb Root, and Licorice Root.',
      bg: 'linear-gradient(160deg, #064e3b 0%, #065f46 40%, #047857 100%)',
    },
    {
      tag: 'Complete Support',
      tagIcon: iconMeteor,
      text: 'Pumpkin Seed, Cayenne Pepper, and more.',
      bg: 'linear-gradient(160deg, #134e4a 0%, #115e59 40%, #0d9488 100%)',
    },
  ];
</script>

<section class="w-full flex justify-center">
  <div class="w-full max-w-[1040px] flex flex-col gap-8">
    <div use:animateOnScroll class="flex flex-col gap-3">
      <span class="font-serif text-2xl text-gray-400 tracking-widest uppercase">Cleanse</span>
      <h2 class="font-serif text-5xl leading-none text-gray-900">Rediscover Your Digestive Harmony.</h2>
      <div class="flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2 w-fit mt-2">
        <img src={iconLeaf} alt="" class="w-5 h-5 brightness-0 opacity-60" />
        <span class="text-sm text-green-800 font-medium tracking-wide">CLEANSE</span>
      </div>
    </div>

    <div use:animateOnScroll={{ stagger: 150, y: 60, scale: 0.95 }} class="grid grid-cols-3 gap-5">
      {#each cards as card}
        <div data-animate class="rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between p-7 min-h-[300px] relative group cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
             style="background: {card.bg};">
          <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div class="relative z-10">
            <div class="flex items-center gap-2 bg-white/25 backdrop-blur-md rounded-full px-4 py-2.5 w-fit border border-white/15 transition-transform duration-500 group-hover:scale-105">
              <img src={card.tagIcon} alt="" class="w-5 h-5" />
              <span class="text-base text-white font-medium">{card.tag}</span>
            </div>
          </div>
          <h3 class="font-serif text-2xl text-white mt-auto relative z-10 drop-shadow-sm">{card.text}</h3>
        </div>
      {/each}
    </div>
  </div>
</section>
