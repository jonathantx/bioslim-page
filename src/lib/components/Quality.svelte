<script>
  import { animateOnScroll } from '../animate.js';
  import iconLeafGreen from '../../assets/images/icon-leaf-green.svg';
  import quality1 from '../../assets/images/quality-1.png';
  import quality2 from '../../assets/images/quality-2.png';

  const cards = [
    {
      title: 'Assembled in the USA',
      body: 'We believe in quality from start to finish. You can feel secure knowing where your supplement comes from.',
      img: quality1,
    },
    {
      title: 'Manufactured in an FDA registered facility',
      body: 'We believe in quality from start to finish. You can feel secure knowing where your supplement comes from.',
      img: quality2,
    },
  ];
</script>

<section class="w-full flex justify-center">
  <div class="w-full max-w-[1040px] flex flex-col gap-8">
    <div use:animateOnScroll class="flex flex-col gap-4 max-w-[600px]">
      <div class="flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2 w-fit">
        <img src={iconLeafGreen} alt="" class="w-5 h-5 brightness-0 opacity-60" />
        <span class="text-sm text-green-800 font-medium">Quality You Can Trust</span>
      </div>
      <h2 class="font-serif text-5xl leading-tight text-gray-900">Assembled with Care.<br/>Delivered with Confidence.</h2>
      <p class="text-base text-gray-600 leading-relaxed">We believe in quality from start to finish. You can feel secure knowing where your supplement comes from.</p>
    </div>

    <div use:animateOnScroll={{ stagger: 200, y: 50 }} class="grid grid-cols-2 gap-6">
      {#each cards as card}
        <div data-animate class="group cursor-pointer">
          <div class="rounded-xl overflow-hidden shadow-md transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
            <img src={card.img} alt={card.title} class="w-full h-[220px] object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div class="flex flex-col gap-1.5 pt-4">
            <h3 class="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-green-700">{card.title}</h3>
            <p class="text-base text-gray-600 leading-relaxed">{card.body}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
