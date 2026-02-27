<script>
  import { animateOnScroll } from '../animate.js';
  import iconArrowRight from '../../assets/images/icon-arrow-right.svg';
  import ingredient1 from '../../assets/images/ingredient-1.png';
  import ingredient2 from '../../assets/images/ingredient-2.png';
  import ingredient3 from '../../assets/images/ingredient-3.png';
  import ingredient4 from '../../assets/images/ingredient-4.png';

  const ingredients = [
    {
      title: 'Fiber & Gut Soothers',
      body: 'A blend of dietary fiber from Oat Bran and Pumpkin Seed with soothing botanicals like Licorice Root and Fennel Seed to support digestive regularity and comfort.',
      img: ingredient1,
    },
    {
      title: 'Natural Flow Stimulants',
      body: 'Powerful botanicals like Senna Leaf, Cascara Sagrada, Buckthorn Bark, and Rhubarb Root, used to support the body\'s natural elimination processes.',
      img: ingredient2,
    },
    {
      title: 'Fruit-Based Antioxidants',
      body: 'Features the digestive support of Prune and antioxidant-rich Acai Berry to naturally complement the formula.',
      img: ingredient3,
    },
    {
      title: 'Thermogenic Support',
      body: 'Includes the warming properties of Cayenne Pepper to complete the formula and support its function.',
      img: ingredient4,
    },
  ];
</script>

<section id="about" class="w-full flex justify-center">
  <div class="w-full max-w-[1040px] flex gap-14">
    <div use:animateOnScroll={{ x: -40, y: 0 }} class="flex flex-col gap-6 max-w-[400px] sticky top-32 self-start">
      <h2 class="font-serif text-5xl leading-none text-gray-900">Key Ingredient Groups</h2>
      <p class="text-base leading-7 text-gray-600">Every capsule of BioSlim CLEANSE delivers a precise 342mg of our advanced, proprietary blend. We've carefully selected each botanical for its unique contribution to your digestive health.</p>
      <button class="flex items-center gap-2.5 bg-green-700 text-white rounded-xl py-4 px-7 w-fit hover:bg-green-800 hover:shadow-lg hover:shadow-green-700/20 active:scale-[0.98] transition-all duration-300 cursor-pointer group">
        <img src={iconArrowRight} alt="" class="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
        <span class="text-lg">Call to Action</span>
      </button>
    </div>

    <div use:animateOnScroll={{ stagger: 120, x: 40, y: 0 }} class="flex-1 flex flex-col">
      {#each ingredients as item, i}
        {#if i > 0}
          <hr class="border-gray-200" />
        {/if}
        <div data-animate class="flex items-start gap-5 py-6 group cursor-pointer transition-all duration-300 hover:bg-gray-50/50 hover:px-4 rounded-xl">
          <img src={item.img} alt={item.title}
               class="w-20 h-20 rounded-xl object-cover shadow-md transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl group-hover:rounded-2xl" />
          <div class="flex flex-col gap-1.5">
            <h3 class="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-green-700">{item.title}</h3>
            <p class="text-base text-gray-600 leading-relaxed">{item.body}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
